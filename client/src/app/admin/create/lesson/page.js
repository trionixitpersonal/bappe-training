"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm, useFieldArray } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";
import { Plus, X, ChevronRight, ChevronLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FileUpload } from "@/components/ui/file-upload";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupTextarea } from "@/components/ui/input-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const base_url = process.env.NEXT_PUBLIC_API_BASE_URL;

// Helper function to log FormData contents for debugging
function logFormData(formData) {
  console.log("=== FormData Contents ===");
  for (const [key, value] of formData.entries()) {
    if (value instanceof File) {
      console.log(`${key}:`, {
        name: value.name,
        size: value.size,
        type: value.type,
        lastModified: new Date(value.lastModified),
      });
    } else {
      console.log(`${key}:`, value);
    }
  }
  console.log("========================");
}

// Helper function to generate slug from title
function generateSlug(title) {
  if (!title) return "";
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "") // Remove special characters
    .replace(/[\s_-]+/g, "-") // Replace spaces and underscores with hyphens
    .replace(/^-+|-+$/g, ""); // Remove leading/trailing hyphens
}

// Resource type enum - adjust based on your backend
const RESOURCE_TYPES = [
  { value: "PDF", label: "PDF" },
  { value: "VIDEO", label: "Video" },
  { value: "LINK", label: "Link" },
  { value: "DOCUMENT", label: "Document" },
  { value: "IMAGE", label: "Image" },
  { value: "AUDIO", label: "Audio" },
];

// Course level enum
const COURSE_LEVELS = [
  { value: "Beginner", label: "Beginner" },
  { value: "Intermediate", label: "Intermediate" },
  { value: "Advanced", label: "Advanced" },
];

// Resource schema
const resourceSchema = z.object({
  resource_type: z.enum(
    ["PDF", "VIDEO", "LINK", "DOCUMENT", "IMAGE", "AUDIO"],
    {
      required_error: "Please select a resource type.",
    }
  ),
  title: z
    .string()
    .min(1, "Resource title is required.")
    .max(255, "Resource title must be at most 255 characters."),
  link: z
    .string()
    .max(500, "Resource link must be at most 500 characters.")
    .optional()
    .nullable(),
  description: z.string().optional().nullable(),
  file_size_bytes: z
    .number()
    .int("File size must be an integer.")
    .min(0, "File size must be 0 or greater.")
    .optional()
    .nullable(),
  display_order: z
    .number()
    .int("Display order must be an integer.")
    .min(0, "Display order must be 0 or greater.")
    .default(0),
});

// Main form schema
const formSchema = z.object({
  // Step 1: Course selection
  course_id: z.string().uuid("Please select a valid course."),

  // Step 2: Course part selection
  part_id: z.string().uuid("Please select a valid course part."),

  // Step 3: Lesson details
  serial_no: z
    .number()
    .int("Serial number must be an integer.")
    .min(1, "Serial number must be 1 or greater."),
  title: z
    .string()
    .min(1, "Lesson title is required.")
    .max(255, "Lesson title must be at most 255 characters."),
  short_overview: z.string().min(1, "Short overview is required."),
  main_content: z.string().min(1, "Main content is required."),
  thumbnail: z
    .any()
    .optional()
    .refine((files) => {
      if (!files) return true;
      if (typeof files === "object" && "length" in files && files.length > 0) {
        return files[0]?.size <= 5 * 1024 * 1024;
      }
      return files.length === 0;
    }, "Thumbnail must be less than 5MB"),
  video_tutorial_link: z
    .string()
    .url("Please enter a valid URL.")
    .max(500, "Video tutorial link must be at most 500 characters.")
    .optional()
    .nullable(),
  video_duration_seconds: z
    .number()
    .int("Video duration must be an integer.")
    .min(0, "Video duration must be 0 or greater.")
    .optional()
    .nullable(),
  is_published: z.boolean().default(true),
  is_free_preview: z.boolean().default(false),

  // Resources
  resources: z.array(resourceSchema).optional().default([]),
});

export default function CreateLessonForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [courses, setCourses] = useState([]);
  const [courseParts, setCourseParts] = useState([]);
  const [isLoadingCourses, setIsLoadingCourses] = useState(true);
  const [isLoadingParts, setIsLoadingParts] = useState(false);
  const [isCreatingPart, setIsCreatingPart] = useState(false);
  const [showCreatePartDialog, setShowCreatePartDialog] = useState(false);
  const [newPartForm, setNewPartForm] = useState({
    title: "",
    duration: "",
    level: "Beginner",
    description: "",
    is_published: true,
  });
  const [resourceFiles, setResourceFiles] = useState([]);

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      course_id: "",
      part_id: "",
      serial_no: 1,
      title: "",
      short_overview: "",
      main_content: "",
      thumbnail: undefined,
      video_tutorial_link: null,
      video_duration_seconds: null,
      is_published: true,
      is_free_preview: false,
      resources: [],
    },
  });

  const {
    fields: resourceFields,
    append: appendResource,
    remove: removeResource,
  } = useFieldArray({
    control: form.control,
    name: "resources",
  });

  // Watch title to generate preview values
  const watchedTitle = form.watch("title");
  const watchedCourseId = form.watch("course_id");
  const watchedPartId = form.watch("part_id");
  const generatedSlug = watchedTitle ? generateSlug(watchedTitle) : "";
  const generatedAltText = watchedTitle || "";

  // Fetch courses on mount
  useEffect(() => {
    setIsLoadingCourses(true);
    fetch(`${base_url}/crud/read/courses`)
      .then(async (res) => {
        if (!res.ok) {
          const errorData = await res.json().catch(() => ({}));
          throw new Error(
            errorData.message ||
              `Failed to fetch courses: ${res.status} ${res.statusText}`
          );
        }
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setCourses(data);
        } else {
          setCourses([{ id: "placeholder-1", title: "No courses available" }]);
          toast.warning("No courses available", {
            description: "Please create a course first.",
            position: "bottom-right",
          });
        }
      })
      .catch((err) => {
        console.error("Error fetching courses:", err);
        setCourses([{ id: "placeholder-1", title: "No courses available" }]);
        toast.error("Failed to fetch courses", {
          description:
            err.message ||
            "An unexpected error occurred. Please check your API connection.",
          position: "bottom-right",
        });
      })
      .finally(() => {
        setIsLoadingCourses(false);
      });
  }, []);

  // Fetch course parts when course is selected
  useEffect(() => {
    if (watchedCourseId && !watchedCourseId.startsWith("placeholder-")) {
      setIsLoadingParts(true);
      fetch(`${base_url}/crud/read/course_parts/${watchedCourseId}`)
        .then(async (res) => {
          if (!res.ok) {
            const errorData = await res.json().catch(() => ({}));
            throw new Error(
              errorData.message ||
                `Failed to fetch course parts: ${res.status} ${res.statusText}`
            );
          }
          return res.json();
        })
        .then((data) => {
          if (Array.isArray(data)) {
            setCourseParts(data);
            if (data.length === 0) {
              toast.info("No course parts found", {
                description: "Create a new part to continue.",
                position: "bottom-right",
              });
            }
          } else {
            setCourseParts([]);
          }
        })
        .catch((err) => {
          console.error("Error fetching course parts:", err);
          setCourseParts([]);
          toast.error("Failed to load course parts", {
            description:
              err.message ||
              "An unexpected error occurred. Please try again or create a new part.",
            position: "bottom-right",
          });
        })
        .finally(() => {
          setIsLoadingParts(false);
        });
    } else {
      setCourseParts([]);
      form.setValue("part_id", "");
    }
  }, [watchedCourseId, form]);

  // Create new course part
  const handleCreatePart = async () => {
    if (!watchedCourseId || watchedCourseId.startsWith("placeholder-")) {
      toast.error("Please select a course first", {
        position: "bottom-right",
      });
      return;
    }

    if (!newPartForm.title.trim() || !newPartForm.duration.trim()) {
      toast.error("Please fill in all required fields", {
        position: "bottom-right",
      });
      return;
    }

    setIsCreatingPart(true);
    try {
      const response = await fetch(
        `${base_url}/crud/create/course_part/${watchedCourseId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: newPartForm.title,
            duration: newPartForm.duration,
            level: newPartForm.level,
            description: newPartForm.description || "",
            is_published: newPartForm.is_published,
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.message || `Failed to create part: ${response.statusText}`
        );
      }

      const result = await response.json();

      // Refresh parts list
      try {
        const partsResponse = await fetch(
          `${base_url}/crud/read/course_parts/${watchedCourseId}`
        );
        if (partsResponse.ok) {
          const partsData = await partsResponse.json();
          if (Array.isArray(partsData)) {
            setCourseParts(partsData);
          }
        } else {
          // If refresh fails, still add the new part to the list manually
          setCourseParts((prev) => [...prev, result]);
        }
      } catch (refreshError) {
        console.error("Error refreshing parts list:", refreshError);
        // If refresh fails, still add the new part to the list manually
        setCourseParts((prev) => [...prev, result]);
      }

      // Select the newly created part
      form.setValue("part_id", result.id);

      // Reset form and close dialog
      setNewPartForm({
        title: "",
        duration: "",
        level: "Beginner",
        description: "",
        is_published: true,
      });
      setShowCreatePartDialog(false);

      toast.success("Course part created successfully!", {
        description: `"${result.title}" has been created.`,
        position: "bottom-right",
      });
    } catch (error) {
      toast.error("Failed to create course part", {
        description:
          error.message || "An unexpected error occurred. Please try again.",
        position: "bottom-right",
      });
      console.error("Error creating course part:", error);
    } finally {
      setIsCreatingPart(false);
    }
  };

  // Form submission
  async function onSubmit(data) {
    setIsSubmitting(true);

    try {
      // Validate that placeholder values are not being submitted
      if (data.course_id?.startsWith("placeholder-")) {
        throw new Error(
          "Please select a valid course. API connection may be unavailable."
        );
      }
      if (data.part_id?.startsWith("placeholder-")) {
        throw new Error(
          "Please select a valid course part. API connection may be unavailable."
        );
      }

      // Create FormData for file upload
      const formData = new FormData();
      formData.append("course_id", data.course_id);
      formData.append("part_id", data.part_id);
      formData.append("serial_no", data.serial_no.toString());
      formData.append("title", data.title);
      formData.append("short_overview", data.short_overview);
      formData.append("main_content", data.main_content);
      formData.append("is_published", data.is_published.toString());
      formData.append("is_free_preview", data.is_free_preview.toString());

      // Auto-generate slug and alt_text from title
      const slug = generateSlug(data.title);
      formData.append("slug", slug);
      formData.append("alt_text", data.title);

      // Append optional fields
      if (data.video_tutorial_link) {
        formData.append("video_tutorial_link", data.video_tutorial_link);
      }
      if (
        data.video_duration_seconds !== null &&
        data.video_duration_seconds !== undefined
      ) {
        formData.append(
          "video_duration_seconds",
          data.video_duration_seconds.toString()
        );
      }

      // Append thumbnail file if provided
      if (data.thumbnail && data.thumbnail.length > 0) {
        formData.append("thumbnail", data.thumbnail[0]);
      }

      // Process resources and resource files
      if (data.resources && data.resources.length > 0) {
        // Validate and prepare resources
        const processedResources = [];
        const filesToUpload = [];

        for (let i = 0; i < data.resources.length; i++) {
          const resource = data.resources[i];
          const resourceFile = resourceFiles[i];

          // Validate: either file or link must be provided
          const hasFile = resourceFile !== null && resourceFile !== undefined;
          const hasLink = resource.link && resource.link.trim().length > 0;

          if (!hasFile && !hasLink) {
            throw new Error(
              `Resource ${i + 1} must have either a file or a link.`
            );
          }

          // Prepare resource data
          const processedResource = {
            ...resource,
            link: hasFile ? "" : resource.link || "", // Clear link if file is provided
            file_size_bytes: hasFile
              ? resourceFile.size
              : resource.file_size_bytes,
          };

          processedResources.push(processedResource);

          // Add file to upload array (null if no file)
          filesToUpload.push(hasFile ? resourceFile : null);
        }

        // Append resources as JSON
        formData.append("resources", JSON.stringify(processedResources));

        // Append resource files in the same order as resources
        // Backend matches files to resources by index, so we append all files in order
        filesToUpload.forEach((file) => {
          if (file !== null && file !== undefined) {
            formData.append("resource_files", file);
          }
        });
      }
      // Log FormData contents for debugging
      logFormData(formData);

      // Make API call
      const response = await fetch(`${base_url}/crud/create/lesson`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.message || `Failed to create lesson: ${response.statusText}`
        );
      }

      const result = await response.json();

      // Show success toast
      toast.success("Lesson created successfully!", {
        description: `"${data.title}" has been created.`,
        position: "bottom-right",
      });

      // Reset form after successful submission
      form.reset();
      setCurrentStep(1);
      setCourseParts([]);
      setResourceFiles([]);
    } catch (error) {
      // Show error toast
      toast.error("Failed to create lesson", {
        description:
          error.message || "An unexpected error occurred. Please try again.",
        position: "bottom-right",
      });
      console.error("Error creating lesson:", error);
    } finally {
      setIsSubmitting(false);
    }
  }

  const canGoToNextStep = () => {
    if (currentStep === 1) {
      const courseId = form.getValues("course_id");
      return courseId && !courseId.startsWith("placeholder-");
    }
    if (currentStep === 2) {
      const partId = form.getValues("part_id");
      return partId && !partId.startsWith("placeholder-");
    }
    return false;
  };

  const handleNext = () => {
    if (currentStep === 1) {
      form.trigger("course_id").then((isValid) => {
        if (isValid && canGoToNextStep()) {
          setCurrentStep(2);
        }
      });
    } else if (currentStep === 2) {
      form.trigger("part_id").then((isValid) => {
        if (isValid && canGoToNextStep()) {
          setCurrentStep(3);
        }
      });
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const addResource = () => {
    appendResource({
      resource_type: "PDF",
      title: "",
      link: "",
      description: null,
      file_size_bytes: null,
      display_order: resourceFields.length,
    });
    // Add empty slot for file
    setResourceFiles((prev) => [...prev, null]);
  };

  const handleResourceFileChange = (index, file) => {
    setResourceFiles((prev) => {
      const newFiles = [...prev];
      newFiles[index] = file;
      return newFiles;
    });
    // Clear link when file is selected
    if (file) {
      form.setValue(`resources.${index}.link`, "");
    }
  };

  const handleResourceLinkChange = (index, link) => {
    form.setValue(`resources.${index}.link`, link);
    // Clear file when link is provided
    if (link && link.trim().length > 0) {
      setResourceFiles((prev) => {
        const newFiles = [...prev];
        newFiles[index] = null;
        return newFiles;
      });
    }
  };

  const handleRemoveResource = (index) => {
    removeResource(index);
    // Remove corresponding file
    setResourceFiles((prev) => {
      const newFiles = [...prev];
      newFiles.splice(index, 1);
      return newFiles;
    });
  };

  return (
    <Card className="w-full max-w-6xl">
      <CardHeader>
        <CardTitle>Create New Lesson</CardTitle>
        <CardDescription>
          Follow the steps to create a new lesson
        </CardDescription>
        {/* Step indicator */}
        <div className="flex items-center gap-2 mt-4">
          <div
            className={`flex items-center justify-center w-8 h-8 rounded-full ${
              currentStep >= 1
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground"
            }`}
          >
            1
          </div>
          <div
            className={`flex-1 h-1 ${
              currentStep >= 2 ? "bg-primary" : "bg-muted"
            }`}
          />
          <div
            className={`flex items-center justify-center w-8 h-8 rounded-full ${
              currentStep >= 2
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground"
            }`}
          >
            2
          </div>
          <div
            className={`flex-1 h-1 ${
              currentStep >= 3 ? "bg-primary" : "bg-muted"
            }`}
          />
          <div
            className={`flex items-center justify-center w-8 h-8 rounded-full ${
              currentStep >= 3
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground"
            }`}
          >
            3
          </div>
        </div>
        <div className="flex justify-between text-sm mt-2">
          <span
            className={
              currentStep === 1 ? "font-medium" : "text-muted-foreground"
            }
          >
            Select Course
          </span>
          <span
            className={
              currentStep === 2 ? "font-medium" : "text-muted-foreground"
            }
          >
            Select Part
          </span>
          <span
            className={
              currentStep === 3 ? "font-medium" : "text-muted-foreground"
            }
          >
            Lesson Details
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
          {/* Step 1: Course Selection */}
          {currentStep === 1 && (
            <FieldGroup className="space-y-6">
              <Controller
                name="course_id"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-demo-course">
                      Select Course *
                    </FieldLabel>
                    <Select
                      value={field.value}
                      onValueChange={field.onChange}
                      disabled={
                        isSubmitting ||
                        isLoadingCourses ||
                        courses.length === 0 ||
                        courses[0]?.id === "placeholder-1"
                      }
                    >
                      <SelectTrigger
                        id="form-rhf-demo-course"
                        className="w-full"
                        aria-invalid={fieldState.invalid}
                      >
                        <SelectValue placeholder="Select a course" />
                      </SelectTrigger>
                      <SelectContent>
                        {isLoadingCourses ? (
                          <SelectItem value="loading" disabled>
                            Loading courses...
                          </SelectItem>
                        ) : courses.length > 0 ? (
                          courses.map((course) => (
                            <SelectItem key={course.id} value={course.id}>
                              {course.title}
                            </SelectItem>
                          ))
                        ) : (
                          <SelectItem value="placeholder" disabled>
                            No courses available
                          </SelectItem>
                        )}
                      </SelectContent>
                    </Select>
                    {courses.length > 0 &&
                      courses[0]?.id === "placeholder-1" && (
                        <FieldDescription className="text-destructive">
                          Unable to load courses. Please check your API
                          connection.
                        </FieldDescription>
                      )}
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
          )}

          {/* Step 2: Course Part Selection */}
          {currentStep === 2 && (
            <FieldGroup className="space-y-6">
              <Controller
                name="part_id"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <div className="flex items-center justify-between mb-2">
                      <FieldLabel htmlFor="form-rhf-demo-part">
                        Select Course Part *
                      </FieldLabel>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setShowCreatePartDialog(true)}
                        disabled={
                          isSubmitting ||
                          !watchedCourseId ||
                          watchedCourseId.startsWith("placeholder-")
                        }
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Add New Part
                      </Button>
                    </div>
                    <Select
                      value={field.value}
                      onValueChange={field.onChange}
                      disabled={
                        isSubmitting ||
                        isLoadingParts ||
                        courseParts.length === 0
                      }
                    >
                      <SelectTrigger
                        id="form-rhf-demo-part"
                        className="w-full"
                        aria-invalid={fieldState.invalid}
                      >
                        <SelectValue
                          placeholder={
                            isLoadingParts
                              ? "Loading parts..."
                              : "Select a course part"
                          }
                        />
                      </SelectTrigger>
                      <SelectContent>
                        {isLoadingParts ? (
                          <SelectItem value="loading" disabled>
                            Loading parts...
                          </SelectItem>
                        ) : courseParts.length > 0 ? (
                          courseParts.map((part) => (
                            <SelectItem key={part.id} value={part.id}>
                              Part {part.part_number}: {part.title}
                            </SelectItem>
                          ))
                        ) : (
                          <SelectItem value="placeholder" disabled>
                            No parts available. Create a new part.
                          </SelectItem>
                        )}
                      </SelectContent>
                    </Select>
                    <FieldDescription>
                      Select a course part or create a new one using the
                      &quot;Add New Part&quot; button.
                    </FieldDescription>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              {/* Create Part Dialog */}
              {showCreatePartDialog && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                  <Card className="w-full max-w-2xl m-4">
                    <CardHeader>
                      <CardTitle>Create New Course Part</CardTitle>
                      <CardDescription>
                        Create a new part for the selected course
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <FieldGroup className="space-y-4">
                        <Field>
                          <FieldLabel>Part Title *</FieldLabel>
                          <Input
                            value={newPartForm.title}
                            onChange={(e) =>
                              setNewPartForm({
                                ...newPartForm,
                                title: e.target.value,
                              })
                            }
                            placeholder="Enter part title"
                          />
                        </Field>
                        <Field>
                          <FieldLabel>Duration *</FieldLabel>
                          <Input
                            value={newPartForm.duration}
                            onChange={(e) =>
                              setNewPartForm({
                                ...newPartForm,
                                duration: e.target.value,
                              })
                            }
                            placeholder="e.g., 2 weeks, 10 hours"
                          />
                        </Field>
                        <Field>
                          <FieldLabel>Level *</FieldLabel>
                          <Select
                            value={newPartForm.level}
                            onValueChange={(value) =>
                              setNewPartForm({ ...newPartForm, level: value })
                            }
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {COURSE_LEVELS.map((level) => (
                                <SelectItem
                                  key={level.value}
                                  value={level.value}
                                >
                                  {level.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </Field>
                        <Field>
                          <FieldLabel>Description</FieldLabel>
                          <InputGroup>
                            <InputGroupTextarea
                              value={newPartForm.description}
                              onChange={(e) =>
                                setNewPartForm({
                                  ...newPartForm,
                                  description: e.target.value,
                                })
                              }
                              placeholder="Enter part description"
                              rows={4}
                            />
                          </InputGroup>
                        </Field>
                        <Field orientation="horizontal">
                          <FieldLabel>Published</FieldLabel>
                          <div className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={newPartForm.is_published}
                              onChange={(e) =>
                                setNewPartForm({
                                  ...newPartForm,
                                  is_published: e.target.checked,
                                })
                              }
                              className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                            />
                            <span className="text-sm text-muted-foreground">
                              Publish this part
                            </span>
                          </div>
                        </Field>
                      </FieldGroup>
                    </CardContent>
                    <CardFooter>
                      <div className="flex gap-2 ml-auto">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => {
                            setShowCreatePartDialog(false);
                            setNewPartForm({
                              title: "",
                              duration: "",
                              level: "Beginner",
                              description: "",
                              is_published: true,
                            });
                          }}
                          disabled={isCreatingPart}
                        >
                          Cancel
                        </Button>
                        <Button
                          type="button"
                          onClick={handleCreatePart}
                          disabled={isCreatingPart}
                        >
                          {isCreatingPart ? "Creating..." : "Create Part"}
                        </Button>
                      </div>
                    </CardFooter>
                  </Card>
                </div>
              )}
            </FieldGroup>
          )}

          {/* Step 3: Lesson Details */}
          {currentStep === 3 && (
            <FieldGroup className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              <Controller
                name="serial_no"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-demo-serial-no">
                      Serial Number *
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-rhf-demo-serial-no"
                      type="number"
                      min="1"
                      step="1"
                      aria-invalid={fieldState.invalid}
                      placeholder="1"
                      onChange={(e) =>
                        field.onChange(parseInt(e.target.value) || 1)
                      }
                      value={field.value}
                    />
                    <FieldDescription>
                      The order number of this lesson within the course part.
                    </FieldDescription>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="title"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-demo-title">
                      Lesson Title *
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-rhf-demo-title"
                      aria-invalid={fieldState.invalid}
                      placeholder="Enter the lesson title"
                      autoComplete="off"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="short_overview"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field
                    data-invalid={fieldState.invalid}
                    className="lg:col-span-2"
                  >
                    <FieldLabel htmlFor="form-rhf-demo-short-overview">
                      Short Overview *
                    </FieldLabel>
                    <InputGroup>
                      <InputGroupTextarea
                        {...field}
                        id="form-rhf-demo-short-overview"
                        placeholder="Enter a brief overview of the lesson"
                        rows={4}
                        className="min-h-20 resize-none"
                        aria-invalid={fieldState.invalid}
                      />
                    </InputGroup>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="main_content"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field
                    data-invalid={fieldState.invalid}
                    className="lg:col-span-2"
                  >
                    <FieldLabel htmlFor="form-rhf-demo-main-content">
                      Main Content *
                    </FieldLabel>
                    <InputGroup>
                      <InputGroupTextarea
                        {...field}
                        id="form-rhf-demo-main-content"
                        placeholder="Enter the main content (HTML supported)"
                        rows={10}
                        className="min-h-40 resize-none"
                        aria-invalid={fieldState.invalid}
                      />
                    </InputGroup>
                    <FieldDescription>
                      Provide the main content of the lesson. HTML content is
                      supported.
                    </FieldDescription>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="thumbnail"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-demo-thumbnail">
                      Lesson Thumbnail
                    </FieldLabel>
                    <FileUpload
                      onChange={(files) => {
                        const dataTransfer = new DataTransfer();
                        files.forEach((file) => dataTransfer.items.add(file));
                        field.onChange(dataTransfer.files);
                      }}
                    />
                    <FieldDescription>
                      Upload a thumbnail image for the lesson (max 5MB)
                    </FieldDescription>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="video_tutorial_link"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-demo-video-link">
                      Video Tutorial Link
                    </FieldLabel>
                    <Input
                      {...field}
                      value={field.value || ""}
                      id="form-rhf-demo-video-link"
                      type="url"
                      aria-invalid={fieldState.invalid}
                      placeholder="https://example.com/video"
                      autoComplete="off"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="video_duration_seconds"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-demo-video-duration">
                      Video Duration (seconds)
                    </FieldLabel>
                    <Input
                      {...field}
                      value={field.value || ""}
                      id="form-rhf-demo-video-duration"
                      type="number"
                      min="0"
                      step="1"
                      aria-invalid={fieldState.invalid}
                      placeholder="0"
                      onChange={(e) =>
                        field.onChange(
                          e.target.value ? parseInt(e.target.value) : null
                        )
                      }
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="is_published"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field
                    data-invalid={fieldState.invalid}
                    orientation="horizontal"
                  >
                    <FieldLabel htmlFor="form-rhf-demo-is-published">
                      Published
                    </FieldLabel>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="form-rhf-demo-is-published"
                        checked={field.value}
                        onChange={(e) => field.onChange(e.target.checked)}
                        className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                        aria-invalid={fieldState.invalid}
                      />
                      <span className="text-sm text-muted-foreground">
                        Publish this lesson
                      </span>
                    </div>
                  </Field>
                )}
              />

              <Controller
                name="is_free_preview"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field
                    data-invalid={fieldState.invalid}
                    orientation="horizontal"
                  >
                    <FieldLabel htmlFor="form-rhf-demo-is-free-preview">
                      Free Preview
                    </FieldLabel>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="form-rhf-demo-is-free-preview"
                        checked={field.value}
                        onChange={(e) => field.onChange(e.target.checked)}
                        className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                        aria-invalid={fieldState.invalid}
                      />
                      <span className="text-sm text-muted-foreground">
                        Allow free preview of this lesson
                      </span>
                    </div>
                  </Field>
                )}
              />

              {/* Auto-Generated Fields Preview */}
              <Field className="lg:col-span-2">
                <FieldLabel>Auto-Generated Fields Preview</FieldLabel>
                <FieldDescription>
                  These fields are automatically generated from the lesson
                  title.
                </FieldDescription>
                <div className="mt-4 p-4 border rounded-lg bg-muted/50 space-y-3">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      Slug:
                    </label>
                    <div className="mt-1 p-2 bg-background border rounded text-sm font-mono break-all">
                      {generatedSlug || (
                        <span className="text-muted-foreground">
                          Enter a title to generate slug
                        </span>
                      )}
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">
                      Alt Text:
                    </label>
                    <div className="mt-1 p-2 bg-background border rounded text-sm break-all">
                      {generatedAltText || (
                        <span className="text-muted-foreground">
                          Enter a title to generate alt text
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Field>

              {/* Lesson Resources Section */}
              <Field className="lg:col-span-2">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <FieldLabel>Lesson Resources</FieldLabel>
                    <FieldDescription>
                      Add resources like PDFs, videos, links, etc. for this
                      lesson.
                    </FieldDescription>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addResource}
                    disabled={isSubmitting}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Resource
                  </Button>
                </div>

                {resourceFields.length === 0 ? (
                  <div className="p-8 border border-dashed rounded-lg text-center text-muted-foreground">
                    No resources added yet. Click &quot;Add Resource&quot; to
                    add one.
                  </div>
                ) : (
                  <div className="space-y-4">
                    {resourceFields.map((field, index) => (
                      <Card key={field.id} className="p-4">
                        <div className="flex items-start justify-between mb-4">
                          <h4 className="font-medium">Resource {index + 1}</h4>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemoveResource(index)}
                            disabled={isSubmitting}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                        <FieldGroup className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                          <Controller
                            name={`resources.${index}.resource_type`}
                            control={form.control}
                            render={({ field, fieldState }) => (
                              <Field data-invalid={fieldState.invalid}>
                                <FieldLabel>Resource Type *</FieldLabel>
                                <Select
                                  value={field.value}
                                  onValueChange={field.onChange}
                                  disabled={isSubmitting}
                                >
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {RESOURCE_TYPES.map((type) => (
                                      <SelectItem
                                        key={type.value}
                                        value={type.value}
                                      >
                                        {type.label}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                                {fieldState.invalid && (
                                  <FieldError errors={[fieldState.error]} />
                                )}
                              </Field>
                            )}
                          />

                          <Controller
                            name={`resources.${index}.title`}
                            control={form.control}
                            render={({ field, fieldState }) => (
                              <Field data-invalid={fieldState.invalid}>
                                <FieldLabel>Title *</FieldLabel>
                                <Input
                                  {...field}
                                  placeholder="Enter resource title"
                                  aria-invalid={fieldState.invalid}
                                />
                                {fieldState.invalid && (
                                  <FieldError errors={[fieldState.error]} />
                                )}
                              </Field>
                            )}
                          />

                          {/* File Upload or Link - User can choose either */}
                          <Field className="lg:col-span-2">
                            <FieldLabel>
                              File Upload or Link *
                              {resourceFiles[index] && (
                                <span className="ml-2 text-xs text-green-600 font-normal">
                                  (File selected)
                                </span>
                              )}
                              {!resourceFiles[index] &&
                                form.watch(`resources.${index}.link`) &&
                                form
                                  .watch(`resources.${index}.link`)
                                  .trim() && (
                                  <span className="ml-2 text-xs text-blue-600 font-normal">
                                    (Link provided)
                                  </span>
                                )}
                            </FieldLabel>
                            <div className="space-y-3">
                              {/* File Upload Option */}
                              <div>
                                <label className="text-sm font-medium mb-2 block">
                                  Upload File:
                                </label>
                                <div className="flex gap-2 items-center">
                                  <input
                                    key={`resource-file-${index}-${
                                      resourceFiles[index]
                                        ? "has-file"
                                        : "no-file"
                                    }`}
                                    type="file"
                                    onChange={(e) => {
                                      const file = e.target.files?.[0] || null;
                                      handleResourceFileChange(index, file);
                                    }}
                                    disabled={
                                      isSubmitting ||
                                      (form.watch(`resources.${index}.link`) &&
                                        form
                                          .watch(`resources.${index}.link`)
                                          .trim())
                                    }
                                    className="flex-1 text-sm file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
                                  />
                                  {resourceFiles[index] && (
                                    <Button
                                      type="button"
                                      variant="outline"
                                      size="sm"
                                      onClick={() => {
                                        handleResourceFileChange(index, null);
                                      }}
                                      disabled={isSubmitting}
                                    >
                                      <X className="w-4 h-4" />
                                    </Button>
                                  )}
                                </div>
                                {resourceFiles[index] && (
                                  <p className="mt-1 text-sm text-muted-foreground">
                                    Selected: {resourceFiles[index].name} (
                                    {(resourceFiles[index].size / 1024).toFixed(
                                      2
                                    )}{" "}
                                    KB)
                                  </p>
                                )}
                              </div>

                              {/* Divider */}
                              <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                  <span className="w-full border-t" />
                                </div>
                                <div className="relative flex justify-center text-xs uppercase">
                                  <span className="bg-background px-2 text-muted-foreground">
                                    Or
                                  </span>
                                </div>
                              </div>

                              {/* Link Option */}
                              <div>
                                <label className="text-sm font-medium mb-2 block">
                                  External Link:
                                </label>
                                <Controller
                                  name={`resources.${index}.link`}
                                  control={form.control}
                                  render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                      <Input
                                        {...field}
                                        value={field.value || ""}
                                        type="text"
                                        placeholder="https://example.com/resource or /uploads/file.pdf"
                                        aria-invalid={fieldState.invalid}
                                        onChange={(e) => {
                                          field.onChange(e);
                                          handleResourceLinkChange(
                                            index,
                                            e.target.value
                                          );
                                        }}
                                        disabled={
                                          isSubmitting || !!resourceFiles[index]
                                        }
                                      />
                                      <FieldDescription>
                                        {resourceFiles[index]
                                          ? "Clear the file above to use a link instead"
                                          : "Enter a URL or relative path starting with '/'"}
                                      </FieldDescription>
                                      {fieldState.invalid && (
                                        <FieldError
                                          errors={[fieldState.error]}
                                        />
                                      )}
                                    </Field>
                                  )}
                                />
                              </div>
                            </div>
                            {!resourceFiles[index] &&
                              (!form.watch(`resources.${index}.link`) ||
                                !form
                                  .watch(`resources.${index}.link`)
                                  .trim()) && (
                                <FieldDescription className="text-amber-600">
                                  Either a file or a link must be provided for
                                  this resource.
                                </FieldDescription>
                              )}
                          </Field>

                          <Controller
                            name={`resources.${index}.description`}
                            control={form.control}
                            render={({ field, fieldState }) => (
                              <Field
                                data-invalid={fieldState.invalid}
                                className="lg:col-span-2"
                              >
                                <FieldLabel>Description</FieldLabel>
                                <InputGroup>
                                  <InputGroupTextarea
                                    {...field}
                                    value={field.value || ""}
                                    placeholder="Enter resource description"
                                    rows={3}
                                    aria-invalid={fieldState.invalid}
                                  />
                                </InputGroup>
                                {fieldState.invalid && (
                                  <FieldError errors={[fieldState.error]} />
                                )}
                              </Field>
                            )}
                          />

                          <Controller
                            name={`resources.${index}.file_size_bytes`}
                            control={form.control}
                            render={({ field, fieldState }) => (
                              <Field data-invalid={fieldState.invalid}>
                                <FieldLabel>File Size (bytes)</FieldLabel>
                                <Input
                                  {...field}
                                  value={field.value || ""}
                                  type="number"
                                  min="0"
                                  step="1"
                                  placeholder="0"
                                  onChange={(e) =>
                                    field.onChange(
                                      e.target.value
                                        ? parseInt(e.target.value)
                                        : null
                                    )
                                  }
                                  aria-invalid={fieldState.invalid}
                                />
                                {fieldState.invalid && (
                                  <FieldError errors={[fieldState.error]} />
                                )}
                              </Field>
                            )}
                          />

                          <Controller
                            name={`resources.${index}.display_order`}
                            control={form.control}
                            render={({ field, fieldState }) => (
                              <Field data-invalid={fieldState.invalid}>
                                <FieldLabel>Display Order</FieldLabel>
                                <Input
                                  {...field}
                                  type="number"
                                  min="0"
                                  step="1"
                                  placeholder="0"
                                  onChange={(e) =>
                                    field.onChange(
                                      parseInt(e.target.value) || 0
                                    )
                                  }
                                  value={field.value}
                                  aria-invalid={fieldState.invalid}
                                />
                                {fieldState.invalid && (
                                  <FieldError errors={[fieldState.error]} />
                                )}
                              </Field>
                            )}
                          />
                        </FieldGroup>
                      </Card>
                    ))}
                  </div>
                )}
              </Field>
            </FieldGroup>
          )}
        </form>
      </CardContent>
      <CardFooter>
        <div className="flex items-center justify-between w-full">
          <Button
            type="button"
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === 1 || isSubmitting}
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div className="flex gap-2">
            {currentStep < 3 ? (
              <Button
                type="button"
                onClick={handleNext}
                disabled={!canGoToNextStep() || isSubmitting}
              >
                Next
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => form.reset()}
                  disabled={isSubmitting}
                >
                  Reset
                </Button>
                <Button
                  type="submit"
                  form="form-rhf-demo"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Creating..." : "Create Lesson"}
                </Button>
              </>
            )}
          </div>
        </div>
      </CardFooter>
    </Card>
  );
}
