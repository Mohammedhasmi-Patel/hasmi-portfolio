import type { Metadata } from "next";
import { About } from "@/components/sections/About";

export const metadata: Metadata = {
  title: "About — Hasmi Patel",
  description:
    "Background, education (B.Sc. Mathematics, MCA), and 18 months of full-stack development experience at Netizens Technology.",
};

export default function AboutPage() {
  return <About />;
}
