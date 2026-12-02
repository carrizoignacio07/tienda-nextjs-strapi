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
    <section className="px-5 min-w-2/3 max-w-5xl flex flex-row items-start justify-between gap-x-16">
      <h1 className="text-4xl font-bold">{title}</h1>
      <BlocksRenderer content={descriptionContent}></BlocksRenderer>
      {image ? (
        <Image src={image} alt={title} width={500} height={500} />
      ) : null}
    </section>
  );
}
