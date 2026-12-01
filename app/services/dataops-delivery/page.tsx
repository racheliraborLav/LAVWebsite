import type { Metadata } from "next";
import { ServicePage, SERVICES } from "@/components/ServicePage";

export const metadata: Metadata = { title: "DataOps Delivery" };

export default function Page() {
  return <ServicePage service={SERVICES.delivery} />;
}
