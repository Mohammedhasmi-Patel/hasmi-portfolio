import type { Metadata } from "next";
import { Projects } from "@/components/sections/Projects";

export const metadata: Metadata = {
  title: "Projects — Hasmi Patel",
  description:
    "Full-stack software projects including Task Management System, Blog Management System, and E-Commerce System.",
};

export default function ProjectsPage() {
  return <Projects />;
}
