import { ServiceCard } from "@/components";

export default async function CategoryPage({ params }) {
  const { slug } = await params;

  // Remove the category UUID from the URL to get the readable slug
  const categorySlug = slug.replace(
    /-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
    ""
  );

  // Convert URL slug into a readable title
  const titleMap = {
    beauty: "Beauty Parlour",
    hospitals: "Hospitals",
    "car-wash": "Car Wash",
    "chartered-accountant": "Chartered Accountant",
    law: "Law Services",
    "pet-care": "Pet Care",
    salons: "Salons",
  };

  const title = titleMap[categorySlug] || "Services";

  return (
    <main className="min-h-screen bg-[#F6F7F9]">
      <ServiceCard title={title} />
    </main>
  );
}