export function success(
  data: any,
  status = 200,
  pagination?: Record<string, unknown>,
) {
  return Response.json(
    {
      success: true,
      data,
      ...(pagination ? { pagination } : {}),
    },
    { status }
  );
}

export function error(message: string, status = 400) {
  return Response.json(
    {
      success: false,
      code:
        status === 400
          ? "BAD_REQUEST"
          : status === 401
            ? "UNAUTHORIZED"
            : status === 403
              ? "FORBIDDEN"
              : status === 404
                ? "NOT_FOUND"
                : status === 409
                  ? "CONFLICT"
                  : "ERROR",
      message,
    },
    { status }
  );
}
