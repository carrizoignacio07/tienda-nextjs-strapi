import { getCategories } from "../lib/get-categories";

export const Categories = async () => {
  const categories = await getCategories();
  console.log("categories", categories);
  if (categories.length === 0) return null;
  return (
    <section>
      <div>Categories</div>
    </section>
  );
};
