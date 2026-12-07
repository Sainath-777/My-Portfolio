import content from "../i18n/content.json";
import { allowIndexing, profile } from "../lib/profile";

export default function sitemap() {
  if (!allowIndexing) return [];

  const projects = content.projects.projectList.map(project => "/projects/" + project.slug);
  return ["/", "/projects", ...projects, "/contact"].map(path => ({
    url: new URL(path, profile.siteUrl).href,
  }));
}
