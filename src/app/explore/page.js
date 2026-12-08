
import { ServiceCard } from "@/components";
import { getExploreBusinesses } from "@/services/exploreService";

export const metadata = {
  title: "Explore Businesses",
  description: "Explore nearby and popular businesses.",
};

export default async function ExplorePage({ searchParams }) {
  const params = await searchParams;

  // Read type from URL
  const requestedType = params.type;

  const type = ["nearby", "popular"].includes(requestedType)
    ? requestedType
    : "nearby";

  // Fetch businesses based on selected type
  const businesses = await getExploreBusinesses({
    type,
  });

  const title =
    type === "nearby"
      ? "Nearby Businesses"
      : "Popular Businesses";

  return (
    <main className="min-h-screen bg-[#F6F7F9]">

      <ServiceCard
        title={title}
        businesses={businesses}
      />

    </main>
  );
}
