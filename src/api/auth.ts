import { api } from "@/lib/api-client";

export type LoginWithEmailPasswordPayload = {
  email: string;
  password: string;
};

export type AuthUser = {
  id?: string;
  name: string;
  email: string;
  role?: string;
};

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function readString(record: Record<string, unknown> | null, keys: string[]) {
  if (!record) return null;

  for (const key of keys) {
    const value = record[key];
    if (typeof value === "string" && value.trim()) return value;
  }

  return null;
}

function normalizeAuthUser(payload: unknown): AuthUser | null {
  const record = asRecord(payload);
  if (!record) return null;

  const id = typeof record.id === "string" ? record.id : undefined;
  const email = readString(record, ["email", "username"]);
  const name = readString(record, ["name", "fullName", "username"]) ?? "Admin";
  const role = readString(record, ["role"]) ?? undefined;

  if (!email) return null;

  return {
    id,
    name,
    email,
    role,
  };
}

export async function loginWithEmailPassword(payload: LoginWithEmailPasswordPayload) {
  return api.post("auth/login-with-email-password", {
    username: payload.email,
    password: payload.password,
  });
}

export async function logoutRequest() {
  return api.post("auth/logout", {});
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const response = await api.get<unknown>("users/me");
  const responseRecord = asRecord(response.data);
  const payload = responseRecord?.data ?? response.data;
  return normalizeAuthUser(payload);
}
