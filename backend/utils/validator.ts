import { badRequest } from "@/lib/app-error";

export function validateRequired(fields: Record<string, any>) {
  for (const key in fields) {
    if (!fields[key]) {
      throw badRequest(`${key} is required`);
    }
  }
}
