import { notFound } from "next/navigation";
import { getBusinessDetails } from "@/services/businessDetails";
import { BusinessDetails } from "@/components";

export default async function AppointmentBookingPage({ params }) {
  const { businessId } = await params;

  if (!businessId) {
    notFound();
  }

  const business = await getBusinessDetails(businessId);

  if (!business) {
    notFound();
  }

  return <BusinessDetails business={business} />;
}