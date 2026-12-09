import Link from "next/link";
import { getCategories } from "../lib/get-categories";
import Image from "next/image";

export default async function CategoriesPage() {
  const categories = await getCategories();
  if (categories.length === 0) return null;
  return (
    <>
      <section className="grid grid-cols-1 gap-7 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {categories.map(
          (category: {
            name: string;
            slug: string;
            description: string;
            image: { url: string | null } | null;
          }) => (
            <article key={category.slug}>
              <Link href={`/categories/${category.slug}`}>
                <h3 className="text-xl font-medium">{category.name}</h3>
              </Link>
              <p>{category.description}</p>
              {category.image && (
                <Image src={category.image || ""} alt={category.name} width={300} height={200} />
              )}
            </article>
          ),
        )}
      </section>
    </>
  );
}
