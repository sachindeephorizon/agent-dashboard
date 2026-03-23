import { api } from "@/lib/api-client";

export type ForgotPasswordEmailPayload = {
  email: string;
};

export type ForgotPasswordOtpPayload = {
  email: string;
  otp: string;
};

export type ChangePasswordWithOtpPayload = {
  email: string;
  otp: string;
  newPassword: string;
};

export async function requestForgotPasswordOtp(payload: ForgotPasswordEmailPayload) {
  return api.post("auth/forgot-password", payload);
}

export async function verifyForgotPasswordOtp(payload: ForgotPasswordOtpPayload) {
  return api.post("auth/forgot-password-otp", payload);
}

export async function changePasswordWithOtp(payload: ChangePasswordWithOtpPayload) {
  return api.post("auth/change-password-with-otp", {
    ...payload,
    password: payload.newPassword,
  });
  
}
