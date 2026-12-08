
import { ServiceCard } from "@/components";
import { getBusinesses } from "@/services/businessService";

export default async function SearchPage({ searchParams }) {
  const params = await searchParams;

  // Homepage navbar search
  const query = (params.q || "").trim();

  // Category selection
  const categoryName = (params.category_name || "").trim();

  // Check whether search criteria exist
  const hasSearchCriteria = Boolean(query || categoryName);

  let businesses = [];
  let pagination = null;

  // Call API only when there is a valid search or category
  if (hasSearchCriteria) {
    const result = await getBusinesses({
      search: query,
      categoryName: categoryName,
      page: Number(params.page || 1),
      pageSize: 30,
    });

    businesses = result.businesses;
    pagination = result.pagination;
  }

  return (
    <main className="min-h-screen bg-[#F6F7F9]">

      {/* Page Heading */}
      {/* <section className="w-full py-5 sm:py-6">
        <div className="mx-auto max-w-[1628px] px-4 sm:px-6 lg:px-20">

          <h1 className="text-lg font-bold text-slate-900 sm:text-2xl">
            {categoryName
              ? categoryName
              : query
                ? `Search results for "${query}"`
                : ""}
          </h1>

        </div>
      </section> */}

      {/* Search Results */}
      {hasSearchCriteria ? (
        businesses.length > 0 ? (
          <ServiceCard businesses={businesses} />
        ) : (
          <div className="mx-auto max-w-[1628px] px-4 py-16 text-center">
            <h2 className="text-xl font-semibold text-slate-800">
              No businesses found
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Try another search or select a different category.
            </p>
          </div>
        )
      ) : (
        /* Initial Search Page */
        <div className="mx-auto max-w-[1628px] px-4 py-16 text-center">

          <h2 className="text-xl font-semibold text-slate-800">
            Find your perfect business
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Search for doctors, salons, hospitals and more.
          </p>

        </div>
      )}

    </main>
  );
}
