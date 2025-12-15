"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";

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
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const base_url = process.env.NEXT_PUBLIC_API_BASE_URL;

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

// Course level enum
const COURSE_LEVELS = [
  { value: "Beginner", label: "Beginner" },
  { value: "Intermediate", label: "Intermediate" },
  { value: "Advanced", label: "Advanced" },
];

const formSchema = z.object({
  title: z
    .string()
    .min(1, "Course title is required.")
    .max(255, "Course title must be at most 255 characters."),
  overview: z.string().min(1, "Overview is required."),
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
  program_id: z.string().uuid("Please select a valid program."),
  instructor_id: z.string().uuid("Please select a valid instructor."),
  level: z.enum(["Beginner", "Intermediate", "Advanced"], {
    required_error: "Please select a course level.",
  }),
  estimated_duration: z
    .string()
    .min(1, "Estimated duration is required.")
    .max(100, "Estimated duration must be at most 100 characters."),
  is_published: z.boolean().default(true),
  is_featured: z.boolean().default(false),
  is_free: z.boolean().default(true),
  price: z.number().min(0, "Price must be 0 or greater.").optional().nullable(),
  meta_description: z
    .string()
    .max(500, "Meta description must be at most 500 characters.")
    .optional()
    .nullable(),
  tags: z.array(z.string()).optional().default([]),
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
});

export default function CreateCourseForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [programs, setPrograms] = useState([]);
  const [instructors, setInstructors] = useState([]);
  const [tagInput, setTagInput] = useState("");

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      overview: "",
      thumbnail: undefined,
      program_id: "",
      instructor_id: "",
      level: "Beginner",
      estimated_duration: "",
      is_published: true,
      is_featured: false,
      is_free: true,
      price: null,
      meta_description: null,
      tags: [],
      video_tutorial_link: null,
      video_duration_seconds: null,
    },
  });

  // Watch title to generate preview values
  const watchedTitle = form.watch("title");
  const generatedSlug = watchedTitle ? generateSlug(watchedTitle) : "";
  const generatedAltText = watchedTitle || "";

  // Fetch programs and instructors on mount
  useEffect(() => {
    // Fetch programs
    fetch(`${base_url}/crud/read/programs`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch programs");
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setPrograms(data);
        } else {
          // Placeholder data if API fails or returns empty
          setPrograms([
            { id: "placeholder-1", title: "No programs available" },
          ]);
        }
      })
      .catch((err) => {
        console.error("Error fetching programs:", err);
        // Placeholder data on error
        setPrograms([{ id: "placeholder-1", title: "No programs available" }]);
      });

    // Fetch instructors
    fetch(`${base_url}/crud/read/instructor`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch instructors");
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setInstructors(data);
        } else {
          // Placeholder data if API fails or returns empty
          setInstructors([
            {
              id: "placeholder-1",
              name: "No instructors available",
              email: "",
            },
          ]);
        }
      })
      .catch((err) => {
        console.error("Error fetching instructors:", err);
        // Placeholder data on error
        setInstructors([
          { id: "placeholder-1", name: "No instructors available", email: "" },
        ]);
      });
  }, []);

  const addTag = () => {
    if (tagInput.trim()) {
      const current = form.getValues("tags") || [];
      form.setValue("tags", [...current, tagInput.trim()]);
      setTagInput("");
    }
  };

  const removeTag = (index) => {
    const current = form.getValues("tags") || [];
    form.setValue(
      "tags",
      current.filter((_, i) => i !== index)
    );
  };

  async function onSubmit(data) {
    setIsSubmitting(true);

    try {
      // Validate that placeholder values are not being submitted
      if (data.program_id?.startsWith("placeholder-")) {
        throw new Error(
          "Please select a valid program. API connection may be unavailable."
        );
      }
      if (data.instructor_id?.startsWith("placeholder-")) {
        throw new Error(
          "Please select a valid instructor. API connection may be unavailable."
        );
      }

      // Create FormData for file upload
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("overview", data.overview);
      formData.append("program_id", data.program_id);
      formData.append("instructor_id", data.instructor_id);
      formData.append("level", data.level);
      formData.append("estimated_duration", data.estimated_duration);
      formData.append("is_published", data.is_published.toString());
      formData.append("is_featured", data.is_featured.toString());
      formData.append("is_free", data.is_free.toString());
      if (data.price !== null && data.price !== undefined) {
        formData.append("price", data.price.toString());
      }
      if (data.meta_description) {
        formData.append("meta_description", data.meta_description);
      }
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

      // Auto-generate slug and alt_text from title
      const slug = generateSlug(data.title);
      formData.append("slug", slug);
      formData.append("alt_text", data.title);

      // Append arrays as JSON
      if (data.tags && data.tags.length > 0) {
        formData.append("tags", JSON.stringify(data.tags));
      }

      // Append thumbnail file if provided
      if (data.thumbnail && data.thumbnail.length > 0) {
        formData.append("thumbnail", data.thumbnail[0]);
      }

      // Make API call
      const response = await fetch(`${base_url}/crud/create/course`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.message || `Failed to create course: ${response.statusText}`
        );
      }

      const result = await response.json();

      // Show success toast
      toast.success("Course created successfully!", {
        description: `"${data.title}" has been created.`,
        position: "bottom-right",
      });

      // Reset form after successful submission
      form.reset();
      setTagInput("");
    } catch (error) {
      // Show error toast
      toast.error("Failed to create course", {
        description:
          error.message || "An unexpected error occurred. Please try again.",
        position: "bottom-right",
      });
      console.error("Error creating course:", error);
    } finally {
      setIsSubmitting(false);
    }
  }

  const tags = form.watch("tags") || [];

  return (
    <Card className="w-full max-w-6xl">
      <CardHeader>
        <CardTitle>Create New Course</CardTitle>
        <CardDescription>
          Enter following details to create a course
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Title */}
            <Controller
              name="title"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field
                  data-invalid={fieldState.invalid}
                  className="lg:col-span-2"
                >
                  <FieldLabel htmlFor="form-rhf-demo-title">
                    Course Title *
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-rhf-demo-title"
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter the title of the course"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Overview */}
            <Controller
              name="overview"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field
                  data-invalid={fieldState.invalid}
                  className="lg:col-span-2"
                >
                  <FieldLabel htmlFor="form-rhf-demo-overview">
                    Course Overview (HTML) *
                  </FieldLabel>
                  <InputGroup>
                    <InputGroupTextarea
                      {...field}
                      id="form-rhf-demo-overview"
                      placeholder="Enter the course overview (HTML content supported)"
                      rows={8}
                      className="min-h-32 resize-none"
                      aria-invalid={fieldState.invalid}
                    />
                  </InputGroup>
                  <FieldDescription>
                    Provide a detailed overview of the course. HTML content is
                    supported.
                  </FieldDescription>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Program Selection */}
            <Controller
              name="program_id"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-program">
                    Program *
                  </FieldLabel>
                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                    disabled={
                      isSubmitting ||
                      programs.length === 0 ||
                      programs[0]?.id === "placeholder-1"
                    }
                  >
                    <SelectTrigger
                      id="form-rhf-demo-program"
                      className="w-full"
                      aria-invalid={fieldState.invalid}
                    >
                      <SelectValue placeholder="Select a program" />
                    </SelectTrigger>
                    <SelectContent>
                      {programs.length > 0 ? (
                        programs.map((program) => (
                          <SelectItem key={program.id} value={program.id}>
                            {program.title}
                          </SelectItem>
                        ))
                      ) : (
                        <SelectItem value="placeholder" disabled>
                          Loading programs...
                        </SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                  {programs.length > 0 &&
                    programs[0]?.id === "placeholder-1" && (
                      <FieldDescription className="text-destructive">
                        Unable to load programs. Please check your API
                        connection.
                      </FieldDescription>
                    )}
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Instructor Selection */}
            <Controller
              name="instructor_id"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-instructor">
                    Instructor *
                  </FieldLabel>
                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                    disabled={
                      isSubmitting ||
                      instructors.length === 0 ||
                      instructors[0]?.id === "placeholder-1"
                    }
                  >
                    <SelectTrigger
                      id="form-rhf-demo-instructor"
                      className="w-full"
                      aria-invalid={fieldState.invalid}
                    >
                      <SelectValue placeholder="Select an instructor" />
                    </SelectTrigger>
                    <SelectContent>
                      {instructors.length > 0 ? (
                        instructors.map((instructor) => (
                          <SelectItem key={instructor.id} value={instructor.id}>
                            {instructor.name || instructor.email}
                          </SelectItem>
                        ))
                      ) : (
                        <SelectItem value="placeholder" disabled>
                          Loading instructors...
                        </SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                  {instructors.length > 0 &&
                    instructors[0]?.id === "placeholder-1" && (
                      <FieldDescription className="text-destructive">
                        Unable to load instructors. Please check your API
                        connection.
                      </FieldDescription>
                    )}
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Course Level */}
            <Controller
              name="level"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-level">
                    Course Level *
                  </FieldLabel>
                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger
                      id="form-rhf-demo-level"
                      className="w-full"
                      aria-invalid={fieldState.invalid}
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {COURSE_LEVELS.map((level) => (
                        <SelectItem key={level.value} value={level.value}>
                          {level.label}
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

            {/* Estimated Duration */}
            <Controller
              name="estimated_duration"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-duration">
                    Estimated Duration *
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-rhf-demo-duration"
                    aria-invalid={fieldState.invalid}
                    placeholder="e.g., 8 weeks, 40 hours"
                    autoComplete="off"
                  />
                  <FieldDescription>
                    Enter the estimated duration (e.g., "8 weeks", "40 hours")
                  </FieldDescription>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Thumbnail */}
            <Controller
              name="thumbnail"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-thumbnail">
                    Course Thumbnail
                  </FieldLabel>
                  <FileUpload
                    onChange={(files) => {
                      const dataTransfer = new DataTransfer();
                      files.forEach((file) => dataTransfer.items.add(file));
                      field.onChange(dataTransfer.files);
                    }}
                  />
                  <FieldDescription>
                    Upload a thumbnail image for the course (max 5MB)
                  </FieldDescription>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Video Tutorial Link */}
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

            {/* Video Duration */}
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

            {/* Meta Description */}
            <Controller
              name="meta_description"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field
                  data-invalid={fieldState.invalid}
                  className="lg:col-span-2"
                >
                  <FieldLabel htmlFor="form-rhf-demo-meta-description">
                    Meta Description (SEO)
                  </FieldLabel>
                  <InputGroup>
                    <InputGroupTextarea
                      {...field}
                      value={field.value || ""}
                      id="form-rhf-demo-meta-description"
                      placeholder="Enter meta description for SEO (max 500 characters)"
                      rows={3}
                      className="min-h-20 resize-none"
                      aria-invalid={fieldState.invalid}
                    />
                    <InputGroupAddon align="block-end">
                      <InputGroupText className="tabular-nums">
                        {(field.value || "").length}/500 characters
                      </InputGroupText>
                    </InputGroupAddon>
                  </InputGroup>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Tags */}
            <Field className="lg:col-span-2">
              <FieldLabel htmlFor="form-rhf-demo-tags">Tags</FieldLabel>
              <div className="flex gap-2 mb-2">
                <Input
                  id="form-rhf-demo-tags"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addTag();
                    }
                  }}
                  placeholder="Enter a tag and press Enter"
                  autoComplete="off"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={addTag}
                  disabled={isSubmitting}
                >
                  Add
                </Button>
              </div>
              {tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {tags.map((tag, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1 px-2 py-1 bg-muted rounded-md text-sm"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => removeTag(index)}
                        className="text-muted-foreground hover:text-foreground"
                        disabled={isSubmitting}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </Field>

            {/* Pricing Section */}
            <Field className="lg:col-span-2">
              <FieldLabel>Pricing</FieldLabel>
              <div className="space-y-4 p-4 border rounded-lg">
                <Controller
                  name="is_free"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field
                      data-invalid={fieldState.invalid}
                      orientation="horizontal"
                    >
                      <FieldLabel htmlFor="form-rhf-demo-is-free">
                        Free Course
                      </FieldLabel>
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id="form-rhf-demo-is-free"
                          checked={field.value}
                          onChange={(e) => {
                            field.onChange(e.target.checked);
                            if (e.target.checked) {
                              form.setValue("price", null);
                            }
                          }}
                          className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                          aria-invalid={fieldState.invalid}
                        />
                        <span className="text-sm text-muted-foreground">
                          Mark this course as free
                        </span>
                      </div>
                    </Field>
                  )}
                />
                {!form.watch("is_free") && (
                  <Controller
                    name="price"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="form-rhf-demo-price">
                          Price
                        </FieldLabel>
                        <Input
                          {...field}
                          value={field.value || ""}
                          id="form-rhf-demo-price"
                          type="number"
                          min="0"
                          step="0.01"
                          aria-invalid={fieldState.invalid}
                          placeholder="0.00"
                          onChange={(e) =>
                            field.onChange(
                              e.target.value ? parseFloat(e.target.value) : null
                            )
                          }
                        />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                )}
              </div>
            </Field>

            {/* Status Section */}
            <Field className="lg:col-span-2">
              <FieldLabel>Status & Visibility</FieldLabel>
              <div className="space-y-4 p-4 border rounded-lg">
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
                          Publish this course
                        </span>
                      </div>
                    </Field>
                  )}
                />
                <Controller
                  name="is_featured"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field
                      data-invalid={fieldState.invalid}
                      orientation="horizontal"
                    >
                      <FieldLabel htmlFor="form-rhf-demo-is-featured">
                        Featured
                      </FieldLabel>
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id="form-rhf-demo-is-featured"
                          checked={field.value}
                          onChange={(e) => field.onChange(e.target.checked)}
                          className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                          aria-invalid={fieldState.invalid}
                        />
                        <span className="text-sm text-muted-foreground">
                          Feature this course
                        </span>
                      </div>
                    </Field>
                  )}
                />
              </div>
            </Field>

            {/* Auto-Generated Fields Preview */}
            <Field className="lg:col-span-2">
              <FieldLabel>Auto-Generated Fields Preview</FieldLabel>
              <FieldDescription>
                These fields are automatically generated from the course title.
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
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              form.reset();
              setTagInput("");
            }}
            disabled={isSubmitting}
          >
            Reset
          </Button>
          <Button type="submit" form="form-rhf-demo" disabled={isSubmitting}>
            {isSubmitting ? "Creating..." : "Create Course"}
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}
