
import { Category, OfferCards, HomeCards } from "@/components";
import { getHomeSummary } from "@/services/homeService";

export default async function Home() {
  const { nearbyBusinesses, trendingBusinesses } =
    await getHomeSummary();

  return (
    <>
      <OfferCards />
      <Category />
      <HomeCards
        title="Nearby You"
        button="View All"
        buttonLink="/services"
        businesses={nearbyBusinesses}
      />
      <HomeCards
        title="Popular"
        button="View All"
        buttonLink="/services"
        businesses={trendingBusinesses}
      />
    </>
  );
}
