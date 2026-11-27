import type { CredentialItem } from "@/types/about";
import type { ContactContent } from "@/types/contact";
import type { NavItem } from "@/types/navigation";
import type { ProjectItem } from "@/types/project";
import type { SocialLink } from "@/types/social";

export const siteConfig = {
  name: "Hasmi Patel",
  footerName: "Hasmi Patel",
  role: "Full-Stack Software Developer",
  location: "Surat, Gujarat, India",
  title: "Hasmi Patel — Full-Stack Software Developer",
  description:
    "Full-Stack Software Developer based in Surat, India. Building practical software solutions with PHP/Laravel, React, TypeScript, C#, and ASP.NET Core.",
  resumeUrl: null as string | null,
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/", id: "home" },
  { label: "About", href: "/about", id: "about" },
  { label: "Projects", href: "/projects", id: "projects" },
  { label: "Contact", href: "/contact", id: "contact" },
];

export const socialLinks: SocialLink[] = [
  {
    platform: "github",
    label: "GitHub",
    href: "https://github.com/Mohammedhasmi-Patel",
  },
  {
    platform: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/patelhasmi/",
  },
];

export const heroContent = {
  eyebrow: "Full-Stack Software Developer",
  location: "Surat, India",
  name: "Hasmi Patel",
  headline:
    "Building practical software solutions with clean code and thoughtful engineering.",
  intro:
    "Software developer with hands-on experience in PHP/Laravel, React, and backend APIs—currently expanding into C# and ASP.NET Core. Focused on maintainable architecture, reliable data layers, and clear user interfaces.",
  primaryCta: {
    label: "View Projects",
    href: "/projects",
  },
  secondaryCta: {
    label: "Contact Me",
    href: "/contact",
  },
  highlights: [
    {
      label: "Current Focus",
      value: "C#, ASP.NET Core & Clean Architecture",
    },
    {
      label: "Production Stack",
      value: "PHP/Laravel, React, TypeScript & SQL",
    },
    {
      label: "Academic Foundation",
      value: "MCA (8.8 CPI) · B.Sc. Mathematics (9.45 CGPA)",
    },
  ],
};

export const aboutContent = {
  eyebrow: "Background",
  title: "About Me",
  paragraphs: [
    "I'm Hasmi Patel, a Full-Stack Software Developer based in Surat, Gujarat, India. My foundation in problem-solving comes from completing a B.Sc. in Mathematics (9.45 CGPA) followed by a Master of Computer Applications (8.8 CPI).",
    "I have 18 months of professional full-stack development experience at Netizens Technology, where I worked across frontend and backend systems using Next.js, React, PHP, and Laravel.",
    "Alongside my production work, I focus on backend architecture, maintainable codebases, and system design—and I am actively building with C# and ASP.NET Core through practical projects.",
  ],
  credentials: [
    {
      category: "Experience",
      title: "Full-Stack Developer",
      organization: "Netizens Technology",
      metric: "18 Months",
      tags: ["Next.js", "React", "PHP", "Laravel"],
    },
    {
      category: "Education",
      title: "Master of Computer Applications (MCA)",
      organization: "Postgraduate Degree",
      metric: "8.8 CPI",
    },
    {
      category: "Education",
      title: "B.Sc. in Mathematics",
      organization: "Undergraduate Degree",
      metric: "9.45 CGPA",
    },
  ] satisfies CredentialItem[],
};

export const projectsList: ProjectItem[] = [
  {
    id: "task-management-system",
    name: "Task Management System",
    description:
      "Full-stack task management application with separate frontend and backend services.",
    technologies: [
      "ASP.NET Core",
      "PostgreSQL",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
    ],
    liveUrl: "https://taskmanagement-frontend-mu.vercel.app/login",
    sourceCode: {
      frontendUrl:
        "https://github.com/Mohammedhasmi-Patel/TaskManagementService-Frontend",
      backendUrl:
        "https://github.com/Mohammedhasmi-Patel/TaskManagement-Service",
    },
  },
  {
    id: "blog-management-system",
    name: "Blog Management System",
    description:
      "Content management platform featuring authentication, CRUD workflows, categories, and tags.",
    technologies: [
      "ASP.NET Core",
      "PostgreSQL",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
    ],
    liveUrl: "https://frontend-blogging-project.vercel.app/",
    sourceCode: {
      frontendUrl: "https://github.com/Mohammedhasmi-Patel/BlogFrontend",
      backendUrl: "https://github.com/Mohammedhasmi-Patel/BlogManagement",
    },
  },
  {
    id: "e-commerce-system",
    name: "E-Commerce System",
    description:
      "Full-stack e-commerce application structured with separate frontend and backend repositories.",
    technologies: [
      "ASP.NET Core",
      "PostgreSQL",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
    ],
    sourceCode: {
      frontendUrl: "https://github.com/Mohammedhasmi-Patel/EcommerceFrontend",
      backendUrl: "https://github.com/Mohammedhasmi-Patel/EcommerceProject",
    },
  },
];

export const contactContent: ContactContent = {
  eyebrow: "Get in Touch",
  title: "Contact Me",
  description:
    "Feel free to reach out for software development opportunities, backend or full-stack collaboration, or project inquiries.",
  email: "patelmohammedhasmi@gmail.com",
  whatsappDisplay: "+91 70968 44859",
  whatsappNumber: "917096844859",
  location: "Surat, Gujarat, India",
};
