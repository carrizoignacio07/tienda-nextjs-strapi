import { Product } from "@/types";
import Image from "next/image";
import { BlocksRenderer } from "@strapi/blocks-react-renderer";

export default function ProductCard({
  name,
  description,
  images,
  price,
}: Product) {
  return (
    <article className="m-5 flex flex-col justify-start items-center border-blue-400 border-3 rounded-lg p-5">
      <h2 className="text-xl font-bold">{name}</h2>
      <BlocksRenderer content={description}></BlocksRenderer>
      {images.map((image) =>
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
      <p className="text-lg font-bold">${price.toFixed(2)}</p>
    </article>
  );
}
