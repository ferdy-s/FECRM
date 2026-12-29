import { badRequest } from "@/lib/app-error";

export type PaginationInput = {
  page: number;
  pageSize: number;
  skip: number;
  take: number;
};

export type PaginationMeta = {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
};

export type PaginatedResult<T> = {
  items: T[];
  pagination: PaginationMeta;
};

export function parsePagination(request: Request): PaginationInput {
  const url = new URL(request.url);
  const rawPage = url.searchParams.get("page");
  const rawPageSize = url.searchParams.get("limit");
  const page = rawPage === null ? 1 : Number(rawPage);
  const pageSize = rawPageSize === null ? 100 : Number(rawPageSize);

  if (!Number.isSafeInteger(page) || page < 1) {
    throw badRequest("page must be a positive integer");
  }

  if (!Number.isSafeInteger(pageSize) || pageSize < 1 || pageSize > 100) {
    throw badRequest("limit must be an integer between 1 and 100");
  }

  const skip = (page - 1) * pageSize;
  if (!Number.isSafeInteger(skip)) {
    throw badRequest("page is too large");
  }

  return {
    page,
    pageSize,
    skip,
    take: pageSize,
  };
}

export function paginationMeta(
  input: PaginationInput,
  total: number,
): PaginationMeta {
  return {
    page: input.page,
    pageSize: input.pageSize,
    total,
    totalPages: Math.ceil(total / input.pageSize),
  };
}
