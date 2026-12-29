"use client";

import {
  useEffect,
} from "react";

import {
  useAuthStore,
} from "@/stores/auth-store";

export function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {

  const restoreAuth =
    useAuthStore(
      (state) =>
        state.restoreAuth
    );

  useEffect(() => {

    const token =
      localStorage.getItem(
        "fecrm_token"
      );

    const user =
      localStorage.getItem(
        "fecrm_user"
      );

    if (!token || !user) return;

    try {
      const parsedUser = JSON.parse(user);

      if (
        parsedUser &&
        typeof parsedUser.id === "string" &&
        typeof parsedUser.name === "string" &&
        typeof parsedUser.email === "string" &&
        typeof parsedUser.role === "string"
      ) {
        restoreAuth(token, parsedUser);
        return;
      }
    } catch {
      // Ignore malformed local session data and let the user sign in again.
    }

    localStorage.removeItem("fecrm_token");
    localStorage.removeItem("fecrm_user");

  }, [restoreAuth]);

  return <>{children}</>;
}
