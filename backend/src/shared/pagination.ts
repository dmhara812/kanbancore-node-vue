export function getPagination(page = 1, size = 20) {
  const safePage = Math.max(1, Number(page));
  const safeSize = Math.min(100, Math.max(1, Number(size)));

  return {
    page: safePage,
    size: safeSize,
    skip: (safePage - 1) * safeSize,
    take: safeSize,
  };
}

export function buildPaginatedResponse<T>(items: T[], total: number, page: number, size: number) {
  return {
    items,
    total,
    page,
    size,
    pages: total > 0 ? Math.ceil(total / size) : 0,
  };
}
