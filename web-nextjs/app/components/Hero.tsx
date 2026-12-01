import Image from "next/image";
import { getHomeInfo } from "../lib/get-home-info";
import {
  BlocksRenderer,
  type BlocksContent,
} from "@strapi/blocks-react-renderer";

export default async function Hero() {
  const { title, description, image } = await getHomeInfo();
  const descriptionContent = description as BlocksContent;
  return (
    <>
      <h1>{title}</h1>
      <div>
        <BlocksRenderer content={descriptionContent}></BlocksRenderer>
      </div>
      {image ? <Image src={image} alt={title} width={500} height={500} /> : null}
    </>
  );
}
