import axios from "axios";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

type PaginationResponse = {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
};

/** Fetch a bounded backend page at a time while preserving the existing array API. */
export async function getAllPages<T>(
  path: string,
  params?: Record<string, string | number | boolean | undefined>,
): Promise<T[]> {
  const items: T[] = [];
  const pageSize = 100;
  let page = 1;

  while (true) {
    const response = await api.get<{
      data: T[];
      pagination?: PaginationResponse;
    }>(path, {
      params: { ...params, page, limit: pageSize },
    });
    const pageItems = response.data.data;
    items.push(...pageItems);

    const pagination = response.data.pagination;
    if (!pagination || page >= pagination.totalPages || pageItems.length === 0) {
      return items;
    }

    page += 1;
  }
}

api.interceptors.request.use((config) => {
  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("fecrm_token")
      : null;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
