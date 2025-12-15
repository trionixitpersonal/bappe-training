"use client";

import * as React from "react";
import { useState } from "react";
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

const base_url = process.env.NEXT_PUBLIC_API_BASE_URL;

const formSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required.")
    .max(255, "Name must be at most 255 characters."),
  bio: z.string().min(1, "Bio is required."),
  email: z
    .string()
    .min(1, "Email is required.")
    .email("Please enter a valid email address.")
    .max(255, "Email must be at most 255 characters."),
  thumbnail: z
    .any()
    .optional()
    .refine((files) => {
      if (!files) return true;
      // Check if it's a FileList-like object
      if (typeof files === "object" && "length" in files && files.length > 0) {
        return files[0]?.size <= 5 * 1024 * 1024;
      }
      return files.length === 0;
    }, "Thumbnail must be less than 5MB"),
  is_featured: z.boolean().default(false),
  social_links: z
    .object({
      website: z
        .string()
        .refine(
          (val) => val === "" || z.string().url().safeParse(val).success,
          {
            message: "Please enter a valid URL.",
          }
        )
        .optional(),
      linkedin: z
        .string()
        .refine(
          (val) => val === "" || z.string().url().safeParse(val).success,
          {
            message: "Please enter a valid URL.",
          }
        )
        .optional(),
      twitter: z
        .string()
        .refine(
          (val) => val === "" || z.string().url().safeParse(val).success,
          {
            message: "Please enter a valid URL.",
          }
        )
        .optional(),
      facebook: z
        .string()
        .refine(
          (val) => val === "" || z.string().url().safeParse(val).success,
          {
            message: "Please enter a valid URL.",
          }
        )
        .optional(),
      instagram: z
        .string()
        .refine(
          (val) => val === "" || z.string().url().safeParse(val).success,
          {
            message: "Please enter a valid URL.",
          }
        )
        .optional(),
      youtube: z
        .string()
        .refine(
          (val) => val === "" || z.string().url().safeParse(val).success,
          {
            message: "Please enter a valid URL.",
          }
        )
        .optional(),
    })
    .optional(),
});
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

export default function CreateInstructorForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      bio: "",
      email: "",
      thumbnail: undefined,
      is_featured: false,
      social_links: {
        website: "",
        linkedin: "",
        twitter: "",
        facebook: "",
        instagram: "",
        youtube: "",
      },
    },
  });

  async function onSubmit(data) {
    setIsSubmitting(true);

    try {
      // Create FormData for file upload
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("bio", data.bio);
      formData.append("email", data.email);
      formData.append("is_featured", data.is_featured.toString());

      // Auto-generate alt_text from name
      formData.append("alt_text", data.name);

      // Append thumbnail file if provided
      if (data.thumbnail && data.thumbnail.length > 0) {
        formData.append("thumbnail", data.thumbnail[0]);
      }

      // Process social links - filter out empty strings and create JSON
      if (data.social_links) {
        const socialLinks = Object.fromEntries(
          Object.entries(data.social_links).filter(
            ([_, value]) => value && value.trim() !== ""
          )
        );
        if (Object.keys(socialLinks).length > 0) {
          formData.append("social_links", JSON.stringify(socialLinks));
        }
      }

      // Log FormData contents for debugging
      logFormData(formData);

      // Make API call
      const response = await fetch(`${base_url}/crud/create/instructor`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.message ||
            `Failed to create instructor: ${response.statusText}`
        );
      }

      const result = await response.json();

      // Show success toast
      toast.success("Instructor created successfully!", {
        description: `"${data.name}" has been created.`,
        position: "bottom-right",
      });

      // Reset form after successful submission
      form.reset();
    } catch (error) {
      // Show error toast
      toast.error("Failed to create instructor", {
        description:
          error.message || "An unexpected error occurred. Please try again.",
        position: "bottom-right",
      });
      console.error("Error creating instructor:", error);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card className="w-full max-w-6xl">
      <CardHeader>
        <CardTitle>Create New Instructor</CardTitle>
        <CardDescription>
          Enter following details to create an instructor
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-name">
                    Instructor Name
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-rhf-demo-name"
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter the instructor's full name"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-email">
                    Email Address
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-rhf-demo-email"
                    type="email"
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter the instructor's email address"
                    autoComplete="email"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="bio"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field
                  data-invalid={fieldState.invalid}
                  className="lg:col-span-2"
                >
                  <FieldLabel htmlFor="form-rhf-demo-bio">Biography</FieldLabel>
                  <InputGroup>
                    <InputGroupTextarea
                      {...field}
                      id="form-rhf-demo-bio"
                      placeholder="Enter the instructor's biography"
                      rows={6}
                      className="min-h-24 resize-none"
                      aria-invalid={fieldState.invalid}
                    />
                  </InputGroup>
                  <FieldDescription>
                    Provide a detailed biography of the instructor.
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
                    Instructor Photo
                  </FieldLabel>
                  <FileUpload
                    onChange={(files) => {
                      // Convert array to FileList-like object
                      const dataTransfer = new DataTransfer();
                      files.forEach((file) => dataTransfer.items.add(file));
                      field.onChange(dataTransfer.files);
                    }}
                  />
                  <FieldDescription>
                    Upload a photo of the instructor (max 5MB)
                  </FieldDescription>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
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
                    Featured Instructor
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
                      Mark this instructor as featured
                    </span>
                  </div>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Field className="lg:col-span-2">
              <FieldLabel>Social Links</FieldLabel>
              <FieldDescription>
                Add social media and website links (optional)
              </FieldDescription>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                <Controller
                  name="social_links.website"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel
                        htmlFor="form-rhf-demo-website"
                        className="text-sm"
                      >
                        Website
                      </FieldLabel>
                      <Input
                        {...field}
                        id="form-rhf-demo-website"
                        type="url"
                        aria-invalid={fieldState.invalid}
                        placeholder="https://example.com"
                        autoComplete="off"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                <Controller
                  name="social_links.linkedin"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel
                        htmlFor="form-rhf-demo-linkedin"
                        className="text-sm"
                      >
                        LinkedIn
                      </FieldLabel>
                      <Input
                        {...field}
                        id="form-rhf-demo-linkedin"
                        type="url"
                        aria-invalid={fieldState.invalid}
                        placeholder="https://linkedin.com/in/username"
                        autoComplete="off"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                <Controller
                  name="social_links.twitter"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel
                        htmlFor="form-rhf-demo-twitter"
                        className="text-sm"
                      >
                        Twitter/X
                      </FieldLabel>
                      <Input
                        {...field}
                        id="form-rhf-demo-twitter"
                        type="url"
                        aria-invalid={fieldState.invalid}
                        placeholder="https://twitter.com/username"
                        autoComplete="off"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                <Controller
                  name="social_links.facebook"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel
                        htmlFor="form-rhf-demo-facebook"
                        className="text-sm"
                      >
                        Facebook
                      </FieldLabel>
                      <Input
                        {...field}
                        id="form-rhf-demo-facebook"
                        type="url"
                        aria-invalid={fieldState.invalid}
                        placeholder="https://facebook.com/username"
                        autoComplete="off"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                <Controller
                  name="social_links.instagram"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel
                        htmlFor="form-rhf-demo-instagram"
                        className="text-sm"
                      >
                        Instagram
                      </FieldLabel>
                      <Input
                        {...field}
                        id="form-rhf-demo-instagram"
                        type="url"
                        aria-invalid={fieldState.invalid}
                        placeholder="https://instagram.com/username"
                        autoComplete="off"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
                <Controller
                  name="social_links.youtube"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel
                        htmlFor="form-rhf-demo-youtube"
                        className="text-sm"
                      >
                        YouTube
                      </FieldLabel>
                      <Input
                        {...field}
                        id="form-rhf-demo-youtube"
                        type="url"
                        aria-invalid={fieldState.invalid}
                        placeholder="https://youtube.com/@username"
                        autoComplete="off"
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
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
            onClick={() => form.reset()}
            disabled={isSubmitting}
          >
            Reset
          </Button>
          <Button type="submit" form="form-rhf-demo" disabled={isSubmitting}>
            {isSubmitting ? "Creating..." : "Create Instructor"}
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}
