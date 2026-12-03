import { ServiceCard } from "@/components";
import { getBusinesses } from "@/services/businessService";

export default async function SearchPage({ searchParams }) {
  const { q = "" } = await searchParams;

  const query = q.trim();

  const { businesses } = await getBusinesses({
    search: query,
    page: 1,
    pageSize: 30,
  });

  return (
    <main className="min-h-screen bg-[#F6F7F9]">

      <section className="w-full bg-white py-5 sm:py-6">
        <div className="mx-auto max-w-[1628px] px-4 sm:px-6 lg:px-20">
          <h1 className="text-lg font-bold text-slate-900 sm:text-2xl">
            Search results for "{query}"
          </h1>
        </div>
      </section>

      <ServiceCard businesses={businesses} />

    </main>
  );
}