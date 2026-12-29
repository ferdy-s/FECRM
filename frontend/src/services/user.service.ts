import { api, getAllPages } from "./api";

import type {
  User,
  UpdateUserDto,
  ResetPasswordResponse,
} from "@/types/user";

export const userService = {

  //////////////////////////////////////////////////////
  // GET USERS
  //////////////////////////////////////////////////////

  async getUsers(
    params?: {
      role?: string;
      isActive?: boolean;
      search?: string;
    },
  ): Promise<User[]> {

    return getAllPages<User>("/users", params);

  },

  //////////////////////////////////////////////////////
// UPDATE USER
//////////////////////////////////////////////////////

async updateUser(
  id: string,
  data: UpdateUserDto,
): Promise<User> {

  const response =
    await api.put(
      `/users/${id}`,
      data,
    );

  return response.data.data;

},

//////////////////////////////////////////////////////
// DELETE USER
//////////////////////////////////////////////////////

async deleteUser(
  id: string,
): Promise<User> {

  const response =
    await api.delete(
      `/users/${id}`,
    );

  return response.data.data;

},

  //////////////////////////////////////////////////////
  // GET SALES USERS
  //////////////////////////////////////////////////////

  async getSalesUsers(): Promise<User[]> {

    return getAllPages<User>("/users", {
      role: "SALES",
      isActive: true,
    });

  },

  //////////////////////////////////////////////////////
  // RESET PASSWORD
  //////////////////////////////////////////////////////

  async resetPassword(
    id: string,
    newPassword: string,
  ): Promise<
    ResetPasswordResponse["data"]
  > {

    const response =
      await api.post<
        ResetPasswordResponse
      >(
        `/users/${id}/reset-password`,
        { newPassword },
      );

    return response.data.data;

  },

};
