"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { authService } from "@/services/auth.service";
import { useAuthStore } from "@/stores/auth-store";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginForm() {

  const router = useRouter();

  const setAuth =
    useAuthStore(
      (state) => state.setAuth
    );

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  async function handleSubmit(
    e: React.FormEvent
  ) {

    e.preventDefault();

    try {

      setLoading(true);

      setError("");

      const response =
        await authService.login({
          email,
          password,
        });

      setAuth(
        response.data.token,
        response.data.user
      );

      switch (
        response.data.user.role
      ) {

        case "ADMIN":
          router.push(
            "/dashboard/admin"
          );
          break;

        case "MANAGER":
          router.push(
            "/dashboard/manager"
          );
          break;

        case "MARKETING":
          router.push(
            "/dashboard/marketing"
          );
          break;

        case "SALES":
          router.push(
            "/dashboard/sales"
          );
          break;

        case "FINANCE":
          router.push(
            "/dashboard/finance"
          );
          break;

        default:
          router.push(
            "/dashboard"
          );
      }

    } catch (err) {
      setError(
        err instanceof TypeError
          ? "Backend tidak terjangkau. Pastikan backend berjalan di port 3000."
          : err instanceof Error
            ? err.message
            : "Login gagal karena error yang tidak diketahui.",
      );

    } finally {

      setLoading(false);

    }
  }

  return (

    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >

      <div className="space-y-2">
        <Label htmlFor="login-email">Work email</Label>
        <Input
          id="login-email"
          name="email"
          type="email"
          autoComplete="username"
          placeholder="name@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={loading}
          className="h-11"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="login-password">Password</Label>
        <Input
          id="login-password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          disabled={loading}
          className="h-11"
        />
      </div>

      {error && (
        <p role="alert" aria-live="polite" className="rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
          {error}
        </p>
      )}

      <Button
        type="submit"
        className="h-11 w-full"
        disabled={loading}
        aria-busy={loading}
      >
        {loading
          ? "Signing In..."
          : "Sign In"}
      </Button>

    </form>
  );
}
