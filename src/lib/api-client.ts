import axios, {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  InternalAxiosRequestConfig,
} from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:9000";
export const API_PREFIX = process.env.NEXT_PUBLIC_API_PREFIX ?? "api";
export const API_VERSION = process.env.NEXT_PUBLIC_API_VERSION ?? "v1";

type RetriableRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

type ApiPathOptions = {
  prefix?: string;
  version?: string;
};

const defaultPathOptions: Required<ApiPathOptions> = {
  prefix: API_PREFIX,
  version: API_VERSION,
};

function normalizePath(path: string) {
  return path.startsWith("/") ? path.slice(1) : path;
}

export function buildApiPath(path: string, options: ApiPathOptions = {}) {
  const merged = { ...defaultPathOptions, ...options };
  return `/${merged.prefix}/${merged.version}/${normalizePath(path)}`;
}

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

let refreshInFlight: Promise<void> | null = null;

async function refreshTokens() {
  if (refreshInFlight) return refreshInFlight;

  refreshInFlight = (async () => {
    await apiClient.post(buildApiPath("auth/refresh"), {});
  })();

  try {
    return await refreshInFlight;
  } finally {
    refreshInFlight = null;
  }
}

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as RetriableRequestConfig | undefined;
    const requestUrl = originalRequest?.url ?? "";
    const isAuthLoginRequest = requestUrl.includes("/auth/login-with-email-password");
    const isAuthRefreshRequest = requestUrl.includes("/auth/refresh");
    const isAuthLogoutRequest = requestUrl.includes("/auth/logout");

    if (
      !originalRequest ||
      originalRequest._retry ||
      error.response?.status !== 401 ||
      isAuthLoginRequest ||
      isAuthRefreshRequest ||
      isAuthLogoutRequest
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      await refreshTokens();
      return apiClient(originalRequest as AxiosRequestConfig);
    } catch (refreshError: unknown) {
      return Promise.reject(refreshError);
    }
  }
);

export function createApiService(client: AxiosInstance, pathOptions: ApiPathOptions = {}) {
  return {
    get<TResponse>(path: string, config?: AxiosRequestConfig) {
      return client.get<TResponse>(buildApiPath(path, pathOptions), config);
    },
    post<TResponse, TBody = unknown>(path: string, body?: TBody, config?: AxiosRequestConfig) {
      return client.post<TResponse>(buildApiPath(path, pathOptions), body, config);
    },
    patch<TResponse, TBody = unknown>(path: string, body?: TBody, config?: AxiosRequestConfig) {
      return client.patch<TResponse>(buildApiPath(path, pathOptions), body, config);
    },
    delete<TResponse>(path: string, config?: AxiosRequestConfig) {
      return client.delete<TResponse>(buildApiPath(path, pathOptions), config);
    },
  };
}

export const api = createApiService(apiClient);
