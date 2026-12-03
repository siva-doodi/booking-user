import { ServiceCard } from "@/components";
import {
  getBusinesses,
  getCategoryNameFromSlug,
} from "@/services/businessService";

export default async function CategoryPage({ params }) {
  const { slug } = await params;

  const categoryName = getCategoryNameFromSlug(slug);

  const { businesses } = await getBusinesses({
    categoryName,
    page: 1,
    pageSize: 30,
  });

  return (
    <main className="min-h-screen bg-[#F6F7F9]">
      <ServiceCard
        title={categoryName}
        businesses={businesses}
      />
    </main>
  );
}