import Image from "next/image";
import { getCategories } from "../lib/get-categories";

export const Categories = async () => {
  const categories = await getCategories();
  if (categories.length === 0) return null;
  return (
    <section className="my-5 px-5 min-w-2/3 max-w-5xl flex flex-col items-start justify-between gap-x-16">
      <h2 className="text-2xl font-bold">All Categories</h2>
      <ul>
        {categories.map(
          (category: {
            name: string;
            slug: string;
            description: string;
            image: { url: string | null } | null;
          }) => (
            <li key={category.slug}>
              <h3 className="text-xl font-medium">{category.name}</h3>
              <p>{category.description}</p>
              {category.image && (
                <Image
                  src={category.image || ""}
                  alt={category.name}
                  width={300}
                  height={200}
                />
              )}
            </li>
          ),
        )}
      </ul>
    </section>
  );
};
