import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { AxiosError } from "axios";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getErrorMessage(
  err: unknown,
  fallback = "Something went wrong. Please try again."
): string {
  if (err instanceof AxiosError) {
    const message =
      err.response?.data?.message ??
      err.response?.data?.error ??
      fallback;
    return typeof message === "string" ? message : fallback;
  }
  return fallback;
}
