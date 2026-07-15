import type { Metadata } from "next";
import { ContactView } from "@/features/contact/components/contact-view";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Vishal Thakur — Technical Artist.",
};

export default function ContactPage() {
  return <ContactView />;
}
