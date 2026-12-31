import axios from "axios";

interface NestErrorPayload {
  message?: string | string[] | Record<string, unknown>;
  error?: string;
  formErrors?: string[];
  fieldErrors?: Record<string, string[] | undefined>;
}

export function getApiErrorMessage(error: unknown, fallback = "Something went wrong"): string {
  if (axios.isAxiosError<NestErrorPayload>(error)) {
    const data = error.response?.data;
    if (data && typeof data === "object") {
      if (typeof data.message === "string" && data.message.trim()) {
        return data.message;
      }
      if (Array.isArray(data.message) && data.message.length > 0) {
        return data.message.join(", ");
      }
      if (Array.isArray(data.formErrors) && data.formErrors.length > 0) {
        return data.formErrors.join(", ");
      }
      if (data.fieldErrors && typeof data.fieldErrors === "object") {
        const firstFieldError = Object.values(data.fieldErrors)
          .flat()
          .find((msg): msg is string => typeof msg === "string" && msg.trim().length > 0);
        if (firstFieldError) return firstFieldError;
      }
      if (typeof data.error === "string" && data.error.trim()) {
        return data.error;
      }
    }
    if (error.code === "ERR_NETWORK") {
      return "Unable to reach the server. Check that the backend is running.";
    }
    if (error.message) {
      return error.message;
    }
  }

  if (error instanceof Error && error.message.trim()) {
    return error.message;
  }

  return fallback;
}
