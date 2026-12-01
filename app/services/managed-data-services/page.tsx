import type { Metadata } from "next";
import { ServicePage, SERVICES } from "@/components/ServicePage";

export const metadata: Metadata = { title: "Support/Managed Data Services" };

export default function Page() {
  return <ServicePage service={SERVICES.managed} />;
}
