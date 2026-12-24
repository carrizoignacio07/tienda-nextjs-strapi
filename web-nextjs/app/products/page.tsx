import { Product } from "@/types";
import ProductCard from "../components/ProductCard";
import { getAllProducts } from "../lib/get-all-products";

type Props = {
  searchParams: {
    [key: string]: string | string[] | undefined;
  };
};

const PAGE_SIZE = 5;

export default async function ProductsPage({ searchParams }: Props) {
  const { page, sortBy } = await searchParams;
  const { pagination, products } = await getAllProducts({
    page,
    sort: sortBy,
    pageSize: PAGE_SIZE,
  });
  return (
    <>
      {products?.map((product: Product) => (
        <ProductCard key={product.slug} {...product} />
      ))}
    </>
  );
}
