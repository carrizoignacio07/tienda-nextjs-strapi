// import { Product } from "@/types";
import { query, strapiMedia } from "./strapi";

type GetProductParams = {
  slug: string;
};

export function getProduct({ slug }: GetProductParams) {
  const url = `products?filters[slug][$contains]=${slug}&populate=images`;
  return query(url).then((res) => {
    const { data } = res;
    const { id, name, price, description, color, stock, images } = data[0];
    const resImages = images?.map((img) => ({
      id: img.id,
      name: img.name,
      alt: img.alternativeText,
      urlThumbnail: strapiMedia(img.formats.thumbnail.url),
      urlLarge: strapiMedia(img.formats.large.url),
      urlMedium: strapiMedia(img.formats.medium.url),
      urlSmall: strapiMedia(img.formats.small.url),
    }));
    // console.log(resImages);
    const product = { id, name, price, description, color, stock, resImages };
    return product;
  });
}
