import { getProducts } from "@/app/lib/get-products";
type Props = {
  params: {
    id: string;
  };
};

export default async function Product({ params }: Props) {
  const { id } = await params;
  const { products } = await getProducts(id);
  return (
    <>
      <h1 className="m-5 text-center text-3xl font-bold">My title</h1>
    </>
  );
}
