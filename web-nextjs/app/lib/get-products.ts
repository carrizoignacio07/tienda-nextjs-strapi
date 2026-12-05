import { query, strapiMedia } from "./strapi";

export function getProducts(id: string) {
  return query(
    `products?filters[product_categories][slug][$contains]=${id}`,
  ).then((res) => {
    const { data, meta } = res;
    const products = data?.map(
      (product: {
        name: string;
        slug: string;
        description: string;
        image: { url: string | null } | null;
        price: number;
      }) => {
        const { name, slug, description, image: rawImage, price } = product;
        const image = strapiMedia(rawImage?.url);
        return { name, slug, description, image, price };
      },
    );
    return { products, pagination: meta?.pagination };
  });
}
