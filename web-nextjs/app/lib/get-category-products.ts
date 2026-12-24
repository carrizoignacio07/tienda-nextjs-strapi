import { Product } from "@/types";
import { query, strapiMedia } from "./strapi";

type GetProductsParams = {
  id?: string;
  page?: string | string[];
  sort?: string | string[];
  pageSize?: number;
};

export function getCategoryProducts({ id, page, sort, pageSize }: GetProductsParams) {
  let url = `products?filters[product_category][slug][$contains]=${id}&populate=images`;

  if (page) url += `&pagination[page]=${page}`;
  if (pageSize) url += `&pagination[pageSize]=${pageSize}`;
  if (sort) url += `&sort=${sort}`;

  return query(url).then((res) => {
    const { data, meta } = res;

    const products = data?.map((product: Product) => {
      const images =
        product.images?.map((img) => ({
          id: img.id,
          name: img.name,
          url: strapiMedia(img.url),
          thumbnail: strapiMedia(img.formats?.thumbnail?.url),
          medium: strapiMedia(img.formats?.medium?.url),
          large: strapiMedia(img.formats?.large?.url),
        })) ?? [];

      return {
        name: product.name,
        slug: product.slug,
        description: product.description,
        images,
        price: product.price,
      };
    });

    return { products, pagination: meta?.pagination };
  });
}
