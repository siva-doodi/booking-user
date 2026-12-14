import { OfferCards, Category } from "@/components";
import { getHomeSummary } from "@/services/homeService";
import LazyHomeCards from "@/components/common/LazyLoad";

export default async function Home() {
  const {
    nearbyBusinesses = [],
    popularBusinesses = [],
  } = await getHomeSummary();

  return (
    <>
      <OfferCards />

      <Category />

      {/* Nearby Businesses */}
      <LazyHomeCards
        title="Nearby You"
        button="View All"
        buttonLink="/explore?type=nearby"
        businesses={nearbyBusinesses}
      />

      {/* Popular Businesses */}
      <LazyHomeCards
        title="Popular"
        button="View All"
        buttonLink="/explore?type=popular"
        businesses={popularBusinesses}
      />
    </>
  );
}