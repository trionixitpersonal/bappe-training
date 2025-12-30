"use client";

import { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useUser } from "@/contexts/user-context";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const base_url = process.env.NEXT_PUBLIC_API_BASE_URL;

const otpSchema = z.object({
  otp: z.string().length(6, "OTP must be 6 digits"),
});

export function OTPForm({ className, ...props }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const { fetchUser } = useUser();
  const inputRefs = useRef([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm({
    resolver: zodResolver(otpSchema),
  });

  const otpValue = watch("otp") || "";

  // Handle individual digit input
  const handleOtpChange = (index, value) => {
    const currentOtp = (otpValue || "").split("").slice(0, 6);
    // Pad array to 6 elements
    while (currentOtp.length < 6) {
      currentOtp.push("");
    }
    currentOtp[index] = value.replace(/[^0-9]/g, "").slice(0, 1);
    const newOtp = currentOtp.join("");
    setValue("otp", newOtp, { shouldValidate: true });

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle paste
  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").replace(/[^0-9]/g, "").slice(0, 6);
    setValue("otp", pastedData, { shouldValidate: true });
    
    // Focus the last filled input or the first empty one
    const focusIndex = Math.min(pastedData.length, 5);
    inputRefs.current[focusIndex]?.focus();
  };

  // Handle backspace
  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otpValue[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  async function onSubmit(data) {
    setIsSubmitting(true);

    try {
      // Make API call to verify OTP
      const response = await fetch(`${base_url}/auth/verify-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ otp: data.otp }),
        credentials: "include",
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.detail ||
            errorData.message ||
            `OTP verification failed: ${response.statusText}`
        );
      }

      const result = await response.json();

      // Fetch user data to update context and get role
      const userData = await fetchUser(false);

      // Determine redirect path based on role
      const redirectPath = userData?.role === "admin" ? "/admin" : "/dashboard";

      // Show success toast
      toast.success("OTP verified successfully!", {
        description: "Welcome! Redirecting...",
        position: "bottom-right",
      });

      // Redirect based on role
      setTimeout(() => {
        router.push(redirectPath);
      }, 1000);
    } catch (error) {
      // Show error toast
      toast.error("OTP verification failed", {
        description:
          error.message || "Invalid OTP. Please try again.",
        position: "bottom-right",
      });
      console.error("Error during OTP verification:", error);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0">
        <CardContent className="p-6 md:p-8">
          <form onSubmit={handleSubmit(onSubmit)}>
            <FieldGroup>
              <div className="flex flex-col items-center gap-2 text-center">
                <h1 className="text-2xl font-bold">Verify OTP</h1>
                <p className="text-muted-foreground text-balance">
                  Enter the 6-digit code sent to your email
                </p>
              </div>
              <Field>
                <FieldLabel htmlFor="otp">OTP Code</FieldLabel>
                <div className="flex gap-2 justify-center">
                  {[0, 1, 2, 3, 4, 5].map((index) => (
                    <Input
                      key={index}
                      ref={(el) => (inputRefs.current[index] = el)}
                      id={`otp-${index}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      className="w-12 h-12 text-center text-lg font-semibold"
                      value={otpValue[index] || ""}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      onPaste={index === 0 ? handlePaste : undefined}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      disabled={isSubmitting}
                      autoFocus={index === 0}
                    />
                  ))}
                </div>
                <input
                  type="hidden"
                  {...register("otp")}
                />
                {errors.otp && <FieldError>{errors.otp.message}</FieldError>}
              </Field>
              <Field>
                <Button type="submit" disabled={isSubmitting} className="w-full">
                  {isSubmitting ? "Verifying..." : "Verify OTP"}
                </Button>
              </Field>
              <FieldDescription className="text-center">
                Didn&apos;t receive the code?{" "}
                <a href="#" className="underline-offset-2 hover:underline">
                  Resend
                </a>
              </FieldDescription>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

