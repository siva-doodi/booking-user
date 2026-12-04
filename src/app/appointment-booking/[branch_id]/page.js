import { notFound } from "next/navigation";
import { getBusinessDetails } from "@/services/businessDetails";
import { BusinessDetails } from "@/components";

export default async function AppointmentBookingPage({ params }) {
  const { branch_id } = await params;

  if (!branch_id) {
    notFound();
  }

  const business = await getBusinessDetails(branch_id);

  if (!business) {
    notFound();
  }

  return <BusinessDetails business={business} />;
}