import { notFound } from "next/navigation";
import ProjectDetailClient from "./ProjectDetailClient";
import content from "../../../i18n/content.json";
import { toEnglishProjectSlug } from "../../../lib/slugs";

const projects = content.projects.projectList;

function findProject(slug) {
  return projects.find(project => project.slug === toEnglishProjectSlug(slug));
}

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const project = findProject((await params).slug);
  if (!project) return { title: "Project not found" };

  return {
    title: project.title.en,
    description: project.shortDesc.en,
    alternates: { canonical: "/projects/" + project.slug },
  };
}

export default async function ProjectDetailPage({ params }) {
  if (!findProject((await params).slug)) notFound();
  return <ProjectDetailClient />;
}
