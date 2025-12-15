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

// Helper function to generate slug from title
function generateSlug(title) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "") // Remove special characters
    .replace(/[\s_-]+/g, "-") // Replace spaces and underscores with hyphens
    .replace(/^-+|-+$/g, ""); // Remove leading/trailing hyphens
}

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

const formSchema = z.object({
  title: z
    .string()
    .min(1, "Program title is required.")
    .max(255, "Program title must be at most 255 characters."),
  description: z.string().min(1, "Description is required."),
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
  is_active: z.boolean().default(true),
  display_order: z
    .number()
    .int("Display order must be an integer.")
    .min(0, "Display order must be 0 or greater.")
    .default(0),
});

export default function CreateProgramForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      thumbnail: undefined,
      is_active: true,
      display_order: 0,
    },
  });

  // Watch title to generate preview values
  const watchedTitle = form.watch("title");
  const generatedSlug = watchedTitle ? generateSlug(watchedTitle) : "";
  const generatedAltText = watchedTitle || "";

  async function onSubmit(data) {
    setIsSubmitting(true);

    try {
      // Create FormData for file upload
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("description", data.description);
      formData.append("is_active", data.is_active.toString());
      formData.append("display_order", data.display_order.toString());

      // Auto-generate slug and alt_text from title
      const slug = generateSlug(data.title);
      formData.append("slug", slug);
      formData.append("alt_text", data.title);

      // Append thumbnail file if provided
      if (data.thumbnail && data.thumbnail.length > 0) {
        formData.append("thumbnail", data.thumbnail[0]);
      }

      // Log FormData contents for debugging
      logFormData(formData);

      // Make API call
      const response = await fetch (`${base_url}/crud/create/program`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.message ||
            `Failed to create program: ${response.statusText}`
        );
      }

      const result = await response.json();

      // Show success toast
      toast.success("Program created successfully!", {
        description: `"${data.title}" has been created.`,
        position: "bottom-right",
      });

      // Reset form after successful submission
      form.reset();
    } catch (error) {
      // Show error toast
      toast.error("Failed to create program", {
        description:
          error.message || "An unexpected error occurred. Please try again.",
        position: "bottom-right",
      });
      console.error("Error creating program:", error);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card className="w-full max-w-6xl">
      <CardHeader>
        <CardTitle>Create New Program</CardTitle>
        <CardDescription>
          Enter following details to create a program
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <Controller
              name="title"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-title">
                    Program Title
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-rhf-demo-title"
                    aria-invalid={fieldState.invalid}
                    placeholder="Enter the title of new program"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="display_order"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-rhf-demo-display-order">
                    Display Order
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-rhf-demo-display-order"
                    type="number"
                    min="0"
                    step="1"
                    aria-invalid={fieldState.invalid}
                    placeholder="0"
                    onChange={(e) =>
                      field.onChange(parseInt(e.target.value) || 0)
                    }
                    value={field.value}
                  />
                  <FieldDescription>
                    Set the display order for sorting programs (lower numbers
                    appear first).
                  </FieldDescription>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="description"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field
                  data-invalid={fieldState.invalid}
                  className="lg:col-span-2"
                >
                  <FieldLabel htmlFor="form-rhf-demo-description">
                    Program Description
                  </FieldLabel>
                  <InputGroup>
                    <InputGroupTextarea
                      {...field}
                      id="form-rhf-demo-description"
                      placeholder="Enter the program description (HTML content supported)"
                      rows={8}
                      className="min-h-32 resize-none"
                      aria-invalid={fieldState.invalid}
                    />
                  </InputGroup>
                  <FieldDescription>
                    Provide a detailed description of the program. HTML content
                    is supported.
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
                    Program Thumbnail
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
                    Upload a thumbnail image for the program (max 5MB)
                  </FieldDescription>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="is_active"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field
                  data-invalid={fieldState.invalid}
                  orientation="horizontal"
                >
                  <FieldLabel htmlFor="form-rhf-demo-is-active">
                    Active Status
                  </FieldLabel>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="form-rhf-demo-is-active"
                      checked={field.value}
                      onChange={(e) => field.onChange(e.target.checked)}
                      className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                      aria-invalid={fieldState.invalid}
                    />
                    <span className="text-sm text-muted-foreground">
                      Mark this program as active
                    </span>
                  </div>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Field className="lg:col-span-2">
              <FieldLabel>Auto-Generated Fields Preview</FieldLabel>
              <FieldDescription>
                These fields are automatically generated from the program title.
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
            onClick={() => form.reset()}
            disabled={isSubmitting}
          >
            Reset
          </Button>
          <Button type="submit" form="form-rhf-demo" disabled={isSubmitting}>
            {isSubmitting ? "Creating..." : "Create Program"}
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}
