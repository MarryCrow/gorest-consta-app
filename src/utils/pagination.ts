export const createPageItems = (currentPage: number, totalPages: number): Array<number | 'ellipsis'> => {
  const pages = new Set<number>([1, totalPages, currentPage, currentPage - 1, currentPage + 1]);

  if (currentPage <= 3) {
    pages.add(2);
    pages.add(3);
    pages.add(4);
  }

  if (currentPage >= totalPages - 2) {
    pages.add(totalPages - 1);
    pages.add(totalPages - 2);
    pages.add(totalPages - 3);
  }

  const normalizedPages = Array.from(pages)
    .filter((page) => page >= 1 && page <= totalPages)
    .sort((a, b) => a - b);

  const result: Array<number | 'ellipsis'> = [];

  normalizedPages.forEach((page, index) => {
    const previousPage = normalizedPages[index - 1];
    if (previousPage && page - previousPage > 1) {
      result.push('ellipsis');
    }
    result.push(page);
  });

  return result;
};
