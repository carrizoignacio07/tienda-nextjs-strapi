import { getProducts } from "@/app/lib/get-products";
type Props = {
  params: {
    id: string;
  };
};

export default async function Products({ params }: Props) {
  const { id } = await params;
  const { products } = await getProducts(id);
  console.log(products);
  return (
    <>
      <h1 className="m-5 text-center text-3xl font-bold">My title</h1>
    </>
  );
}
