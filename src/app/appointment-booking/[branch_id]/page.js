
import { getBusinessDetails } from "@/services/businessDetails";
import BookingPageDetails from "@/components/sections/BusinessDetails";

export const metadata = {
  title: "Book Your Appointment",
  description: "Book your appointment online.",
};

export default async function BookingPage({ params }) {
  const { branch_id } = await params;

  let initialData = null;
  let initialError = null;

  try {
    initialData = await getBusinessDetails(branch_id);
  } catch (error) {
    console.error("STATUS:", error.response?.status);
    console.error("ERROR DETAILS:", error.response?.data);
    console.error("REQUEST PARAMS:", error.config?.params);

    initialError = "Unable to load business details.";
  }

  if (!initialData) {
    return (
      <main className="min-h-screen bg-[#f6f8fc] p-8">
        <div className="mx-auto max-w-xl rounded-md bg-white p-6 text-center">
          <h1 className="text-xl font-bold">
            Business details unavailable
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            {initialError || "Please try again later."}
          </p>
        </div>
      </main>
    );
  }

  return (
    <BookingPageDetails
      branchId={branch_id}
      initialData={initialData}
    />
  );
}
