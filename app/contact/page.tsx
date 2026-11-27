import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contact — Hasmi Patel",
  description:
    "Contact Hasmi Patel via email or WhatsApp for full-stack software development opportunities and project inquiries.",
};

export default function ContactPage() {
  return <Contact />;
}
