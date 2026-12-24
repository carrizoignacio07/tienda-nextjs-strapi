export type ProductImage = {
  id: number;
  name: string;
  url: string | null;
  thumbnail: string | null;
  medium: string | null;
  large: string | null;
};

export type Product = {
  name: string;
  slug: string;
  description: string;
  images: ProductImage[];
  price: number;
};
