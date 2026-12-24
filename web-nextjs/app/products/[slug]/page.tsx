import { getProduct } from "@/app/lib/get-product";
import { BlocksRenderer, type BlocksContent } from "@strapi/blocks-react-renderer";
import Image from "next/image";
type Props = {
  params: {
    slug: string;
  };
};

export default async function Product({ params }: Props) {
  const { slug } = await params;
  const { id, name, price, description, color, stock, resImages } = await getProduct({
    slug,
  });
  // console.log(resImages);
  return (
    <>
      <h1 className="m-5 text-center text-3xl font-bold">{name}</h1>
      <BlocksRenderer content={description}></BlocksRenderer>
      <p>Price: {price}</p>
      <p>Colors: {color}</p>
      <p>Stock: {stock}</p>
      <Image src={resImages[0].urlSmall} alt={resImages[0].name}></Image>
    </>
  );
}
