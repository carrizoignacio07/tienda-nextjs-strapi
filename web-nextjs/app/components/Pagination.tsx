import Link from "next/link";

export function Pagination({
  id,
  page,
  pageSize,
  pageCount,
  total,
}: {
  id: string;
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}) {
  const isFirstPage = page === 1;
  const isLastPage = page === pageCount;
  const prevPage = page - 1;
  const nextPage = page + 1;
  const prevPageUrl = isFirstPage ? "#" : `?page=${prevPage}`;
  const nextPageUrl = isLastPage ? "#" : `?page=${nextPage}`;
  console.log(nextPageUrl);

  return (
    <section className="flex gap-3 justify-center align-center">
      <Link
        className="px-3 py-2 rounded-full bg-blue-500 cursor-pointer hover:bg-blue-700"
        href={`/categories/${id}/${prevPageUrl}`}
      >
        Previus
      </Link>
      <span>
        {page} / {total}
      </span>
      <Link
        className="px-3 py-2 rounded-full bg-blue-500 cursor-pointer hover:bg-blue-700"
        href={`/categories/${id}/${nextPageUrl}`}
      >
        Next
      </Link>
    </section>
  );
}
