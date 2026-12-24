import { getCategoryProducts } from "@/app/lib/get-category-products";
import { Product } from "@/types";
import ProductCard from "@/app/components/ProductCard";
import Link from "next/dist/client/link";
import { Pagination } from "@/app/components/Pagination";

type Props = {
  searchParams: {
    [key: string]: string | string[] | undefined;
  };
  params: {
    id: string;
  };
};

const PAGE_SIZE = 1;

export default async function Products({ params, searchParams }: Props) {
  const { id } = await params;
  const { page, sortBy } = await searchParams;
  const { pagination, products } = await getCategoryProducts({
    id,
    page,
    sort: sortBy,
    pageSize: PAGE_SIZE,
  });
  console.log(pagination);
  const props = { id, ...pagination };
  return (
    <>
      <h1 className="m-5 text-center text-3xl font-bold">My title</h1>
      <section className="px-4 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
        {products?.map((product: Product) => (
          <Link href={`/products/${product.slug}`} key={product.slug}>
            <ProductCard {...product} />
          </Link>
        ))}
      </section>
      <Pagination {...props}></Pagination>
    </>
  );
}
