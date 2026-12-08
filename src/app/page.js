
import { Category, OfferCards, HomeCards } from "@/components";
import { getHomeSummary } from "@/services/homeService";

export default async function Home() {
  const {
    nearbyBusinesses,
    popularBusinesses,
  } = await getHomeSummary();

  return (
    <>
      <OfferCards />

      <Category />

      {/* Nearby Businesses */}
      <HomeCards
        title="Nearby You"
        button="View All"
        buttonLink="/explore?type=nearby"
        businesses={nearbyBusinesses}
      />

      {/* Popular Businesses */}
      <HomeCards
        title="Popular"
        button="View All"
        buttonLink="/explore?type=popular"
        businesses={popularBusinesses}
      />
    </>
  );
}
