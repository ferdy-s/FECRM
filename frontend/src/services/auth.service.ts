import { LoginRequest, LoginResponse } from "@/types/auth";

const API_URL = process.env.NEXT_PUBLIC_API_URL!;

export const authService = {
  async login(
    payload: LoginRequest
  ): Promise<LoginResponse> {

    const response = await fetch(
      `${API_URL}/auth/login`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      }
    );

    if (!response.ok) {
      const body = await response.json().catch(() => null) as {
        message?: string;
      } | null;

      if (response.status === 401) {
        throw new Error(
          "Email/password salah, akun tidak aktif, atau akun belum memiliki credential.",
        );
      }

      if (response.status >= 500) {
        throw new Error(
          "Backend/database bermasalah. Periksa log terminal backend.",
        );
      }

      throw new Error(body?.message ?? `Login gagal (HTTP ${response.status}).`);
    }

    return response.json();
  },
};
