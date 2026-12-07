import ProjectsPageClient from "./ProjectsPageClient";
import content from "../../i18n/content.json";

export const metadata = {
  title: "Projects",
  description: content.seo.projects.description.en,
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return <ProjectsPageClient />;
}
