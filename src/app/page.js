import { Category, OfferCards, HomeCards } from "@/components";
export default function Home() {
  return (
    <>
      <OfferCards />
      <Category />
      <HomeCards
        title="Popular"
        button="View All"
        buttonLink="/services"
      />
       <HomeCards
        title="Nearby You"
        button="View All"
        buttonLink="/services"
      />
    </>
  );
}
