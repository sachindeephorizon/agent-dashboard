"use client";

import { useState } from "react";
import Link from "next/link";
import AuthCard from "@/components/ui/AuthCard";
import AuthHeader from "../_components/AuthHeader";
import InputField from "@/components/ui/InputField";
import PasswordField from "@/components/ui/PasswordField";
import Button from "@/components/ui/Button";
import {
  changePasswordWithOtp,
  requestForgotPasswordOtp,
  verifyForgotPasswordOtp,
} from "@/api/forgot-password";
import { AxiosError } from "axios";

type Step = 1 | 2 | 3;

function KeyIcon() {
  return (
    <svg className="h-7 w-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
      />
    </svg>
  );
}

function getErrorMessage(err: unknown): string {
  if (err instanceof AxiosError) {
    const message =
      err.response?.data?.message ??
      err.response?.data?.error ??
      "Something went wrong";
    return typeof message === "string" ? message : "Something went wrong";
  }
  return "Something went wrong. Please try again.";
}

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [step, setStep] = useState<Step>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [done, setDone] = useState(false);

  const titles: Record<Step, string> = {
    1: "Forgot Password",
    2: "Verify OTP",
    3: "New Password",
  };

  const subtitles: Record<Step, string> = {
    1: "Enter your email to receive a verification code",
    2: "Enter the OTP sent to your email",
    3: "Choose a strong new password",
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!email) {
      setError("Please enter your email.");
      return;
    }

    try {
      setIsSubmitting(true);
      await requestForgotPasswordOtp({ email });
      setSuccess("OTP sent to your email.");
      setStep(2);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!otp) {
      setError("Please enter the OTP.");
      return;
    }

    try {
      setIsSubmitting(true);
      await verifyForgotPasswordOtp({ email, otp });
      setSuccess("OTP verified successfully.");
      setStep(3);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!newPassword || !confirmPassword) {
      setError("Please fill in both password fields.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setIsSubmitting(true);
      await changePasswordWithOtp({ email, otp, newPassword });
      setSuccess("Password changed successfully!");
      setDone(true);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthCard>
      <AuthHeader
        icon={<KeyIcon />}
        title={titles[step]}
        subtitle={subtitles[step]}
      />

      {/* Step indicator */}
      <div className="mb-6 flex items-center justify-center gap-2 text-xs text-gray-400">
        <span className={step >= 1 ? "font-semibold text-blue-600" : ""}>1. Email</span>
        <span>—</span>
        <span className={step >= 2 ? "font-semibold text-blue-600" : ""}>2. OTP</span>
        <span>—</span>
        <span className={step >= 3 ? "font-semibold text-blue-600" : ""}>3. Reset</span>
      </div>

      {success && (
        <div className="mb-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          {success}
        </div>
      )}

      {error && (
        <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {done ? (
        <div className="space-y-4 text-center">
          <Link href="/login">
            <Button fullWidth>Go to Login</Button>
          </Link>
        </div>
      ) : (
        <>
          {step === 1 && (
            <form onSubmit={handleSendOtp} className="space-y-5">
              <InputField
                label="Email Address"
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="agent@example.com"
                required
              />
              <Button type="submit" fullWidth disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Send OTP"}
              </Button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleVerifyOtp} className="space-y-5">
              <InputField
                label="OTP Code"
                id="otp"
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="Enter 6-digit OTP"
                required
              />
              <Button type="submit" fullWidth disabled={isSubmitting}>
                {isSubmitting ? "Verifying..." : "Verify OTP"}
              </Button>
              <Button
                type="button"
                variant="outline"
                fullWidth
                onClick={() => {
                  setStep(1);
                  setError("");
                  setSuccess("");
                }}
              >
                Back
              </Button>
            </form>
          )}

          {step === 3 && (
            <form onSubmit={handleResetPassword} className="space-y-5">
              <PasswordField
                label="New Password"
                id="newPassword"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                required
              />
              <PasswordField
                label="Confirm Password"
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                required
              />
              <Button type="submit" fullWidth disabled={isSubmitting}>
                {isSubmitting ? "Updating..." : "Reset Password"}
              </Button>
            </form>
          )}
        </>
      )}

      <p className="mt-6 text-center text-sm text-gray-500">
        <Link
          href="/login"
          className="font-semibold text-blue-600 hover:text-blue-700"
        >
          Back to Login
        </Link>
      </p>
    </AuthCard>
  );
}
