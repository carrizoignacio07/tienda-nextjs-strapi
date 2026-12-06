import { getProducts } from "@/app/lib/get-products";
import { Product } from "@/types";
import Image from "next/image";
import {
  BlocksRenderer,
  type BlocksContent,
} from "@strapi/blocks-react-renderer";

type Props = {
  searchParams: {
    [key: string]: string | string[] | undefined;
  };
  params: {
    id: string;
  };
};

const PAGE_SIZE = 5;

export default async function Products({ params, searchParams }: Props) {
  const { id } = await params;
  const { page, sortBy } = await searchParams;
  const { pagination, products } = await getProducts({
    id,
    page,
    sort: sortBy,
    pageSize: PAGE_SIZE,
  });

  return (
    <>
      <h1 className="m-5 text-center text-3xl font-bold">My title</h1>
      {products?.map((product: Product) => (
        <div key={product.slug} className="m-5 flex flex-col items-center">
          <h2 className="text-xl font-bold">{product.name}</h2>
          <BlocksRenderer content={product.description}></BlocksRenderer>
          {product.images.map((image) =>
            image.url ? (
              <Image
                key={image.id}
                src={image.url}
                alt={image.name}
                width={500}
                height={500}
              />
            ) : null,
          )}
          <p className="text-lg font-bold">${product.price.toFixed(2)}</p>
        </div>
      ))}
    </>
  );
}
