import assert from "node:assert/strict";
import test from "node:test";
import { parsePagination, paginationMeta } from "@/lib/pagination";

test("pagination applies bounded defaults and calculates offsets", () => {
  const defaults = parsePagination(new Request("http://localhost/api/leads"));
  assert.deepEqual(defaults, {
    page: 1,
    pageSize: 100,
    skip: 0,
    take: 100,
  });

  const secondPage = parsePagination(
    new Request("http://localhost/api/leads?page=3&limit=25"),
  );
  assert.equal(secondPage.skip, 50);
  assert.equal(secondPage.take, 25);
  assert.deepEqual(paginationMeta(secondPage, 61), {
    page: 3,
    pageSize: 25,
    total: 61,
    totalPages: 3,
  });
});

test("pagination rejects invalid and oversized page requests", () => {
  assert.throws(
    () => parsePagination(new Request("http://localhost/api/leads?page=0")),
    { message: "page must be a positive integer" },
  );
  assert.throws(
    () => parsePagination(new Request("http://localhost/api/leads?limit=101")),
    { message: "limit must be an integer between 1 and 100" },
  );
});
