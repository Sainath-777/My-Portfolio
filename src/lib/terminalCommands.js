import content from "../i18n/content.json";
import { contactEmail } from "./contact";
import { profile } from "./profile";

export const TERMINAL_COMMANDS = [
  "help",
  "whoami",
  "about",
  "projects",
  "project",
  "skills",
  "experience",
  "education",
  "contact",
  "open",
  "theme",
  "fullscreen",
  "minimize",
  "pwd",
  "date",
  "history",
  "clear",
  "reset",
];

export const QUICK_COMMAND_CHIPS = [
  "help",
  "whoami",
  "projects",
  "skills",
  "experience",
  "education",
  "contact",
  "reset",
  "clear",
];

const en = (val) => (typeof val === "string" ? val : val?.en || "");

function getProjects() {
  return (content.projects?.projectList || []).filter((p) => en(p.title));
}

export function autocompleteTerminalInput(rawValue = "") {
  const trimmedStart = rawValue.trimStart();
  if (!trimmedStart) return rawValue;

  const lower = trimmedStart.toLowerCase();

  if (lower.startsWith("project ")) {
    const query = lower.slice("project ".length).trim();
    const slugs = getProjects().map((p) => p.slug);
    const match = slugs.find((slug) => slug.startsWith(query));
    return match ? `project ${match}` : rawValue;
  }

  if (lower.startsWith("open ")) {
    const query = lower.slice("open ".length).trim();
    const targets = ["home", "projects", "contact", "skills", "experience", "education", ...getProjects().map((p) => p.slug)];
    const match = targets.find((target) => target.startsWith(query));
    return match ? `open ${match}` : rawValue;
  }

  if (lower.startsWith("theme ")) {
    const query = lower.slice("theme ".length).trim();
    const match = ["dark", "light"].find((mode) => mode.startsWith(query));
    return match ? `theme ${match}` : rawValue;
  }

  if (!trimmedStart.includes(" ")) {
    const match = TERMINAL_COMMANDS.find((cmd) => cmd.startsWith(lower));
    return match ? `${match} ` : rawValue;
  }

  return rawValue;
}

export function runTerminalCommand(rawInput, { history = [], now = new Date() } = {}) {
  const input = String(rawInput || "").trim();
  if (!input) return { action: "noop", blocks: [] };

  const [cmdRaw, ...rest] = input.split(/\s+/);
  const cmd = cmdRaw.toLowerCase();
  const arg = rest.join(" ").trim();
  const argLower = arg.toLowerCase();

  switch (cmd) {
    case "clear":
      return { action: "clear", blocks: [] };

    case "reset":
      return { action: "reset", blocks: [] };

    case "fullscreen":
      return {
        action: "fullscreen",
        blocks: [{ kind: "text", tone: "accent", text: "Expanded terminal to full window." }],
      };

    case "minimize":
      return {
        action: "minimize",
        blocks: [{ kind: "text", tone: "accent", text: "Restored standard terminal window." }],
      };

    case "pwd":
      return {
        action: "output",
        blocks: [{ kind: "text", text: "/home/sainath/portfolio" }],
      };

    case "date":
      return {
        action: "output",
        blocks: [
          {
            kind: "text",
            text: now.toLocaleString("en-IN", {
              timeZone: "Asia/Kolkata",
              dateStyle: "medium",
              timeStyle: "medium",
            }) + " IST",
          },
        ],
      };

    case "history": {
      if (history.length === 0) {
        return {
          action: "output",
          blocks: [{ kind: "text", tone: "muted", text: "No commands in history yet." }],
        };
      }
      return {
        action: "output",
        blocks: [
          {
            kind: "list",
            title: "Command History",
            items: history.map((entry, idx) => `${idx + 1}. ${entry}`),
          },
        ],
      };
    }

    case "help":
      return {
        action: "output",
        blocks: [
          {
            kind: "keyValue",
            title: "Available Commands",
            entries: [
              { key: "whoami / about", value: "Developer profile, role, and quick links" },
              { key: "projects [query]", value: "List portfolio projects (optional filter)" },
              { key: "project <slug>", value: "Inspect case study, stack, and links" },
              { key: "skills [query]", value: "List technical skills and focus areas" },
              { key: "experience", value: "Work and leadership timeline" },
              { key: "education", value: "Academic background" },
              { key: "contact", value: "Email, location, and social profiles" },
              { key: "open <route>", value: "Navigate (home, projects, contact, or project slug)" },
              { key: "theme <dark|light>", value: "Switch color theme" },
              { key: "fullscreen / minimize", value: "Toggle full-window terminal mode" },
              { key: "pwd / date / history", value: "Session environment helpers" },
              { key: "clear / reset", value: "Clear output or restore welcome banner" },
            ],
          },
          {
            kind: "text",
            tone: "muted",
            text: "Shortcuts: Tab (autocomplete) · Up/Down (history) · Ctrl+L (clear)",
          },
        ],
      };

    case "whoami":
    case "about":
      return {
        action: "output",
        blocks: [
          {
            kind: "heading",
            title: profile.name,
            subtitle: `${en(content.home?.role)} · ${en(content.home?.alternateRole)}`,
          },
          {
            kind: "text",
            text: en(content.about?.description) || profile.description,
          },
          {
            kind: "links",
            links: [
              { label: "GitHub", href: en(content.contact?.githubLink), external: true },
              { label: "LinkedIn", href: en(content.contact?.linkedinLink), external: true },
              { label: "Résumé (PDF)", href: "/Sainath_Resume.pdf", external: true },
            ],
          },
        ],
      };

    case "projects": {
      const all = getProjects();
      const filtered = argLower
        ? all.filter((p) => {
            const haystack = [
              p.slug,
              en(p.title),
              en(p.category),
              en(p.shortDesc),
              ...(p.tech || []),
              ...(p.skills || []),
            ]
              .join(" ")
              .toLowerCase();
            return haystack.includes(argLower);
          })
        : all;

      if (filtered.length === 0) {
        return {
          action: "output",
          blocks: [{ kind: "text", tone: "muted", text: `No projects matched "${arg}".` }],
        };
      }

      return {
        action: "output",
        blocks: [
          {
            kind: "projects",
            title: arg ? `Projects matching "${arg}" (${filtered.length})` : `Projects (${filtered.length})`,
            items: filtered.map((p) => ({
              slug: p.slug,
              title: en(p.title),
              category: en(p.category),
              shortDesc: en(p.shortDesc),
            })),
          },
          {
            kind: "text",
            tone: "muted",
            text: "Tip: Click any project or run `project <slug>` for details.",
          },
        ],
      };
    }

    case "project": {
      if (!argLower) {
        return {
          action: "error",
          blocks: [{ kind: "text", tone: "error", text: "Usage: project <slug> (e.g. project doc2u)" }],
        };
      }

      const found = getProjects().find(
        (p) => p.slug.toLowerCase() === argLower || en(p.title).toLowerCase().includes(argLower)
      );

      if (!found) {
        return {
          action: "error",
          blocks: [{ kind: "text", tone: "error", text: `Project "${arg}" not found. Run 'projects' to list all slugs.` }],
        };
      }

      const links = [{ label: "Open Case Study →", href: `/projects/${found.slug}`, external: false }];
      const liveUrl = found.liveDemo || found.live || en(found.link);
      if (liveUrl) links.push({ label: "Live Demo", href: liveUrl, external: true });
      if (found.github) links.push({ label: "GitHub", href: found.github, external: true });

      return {
        action: "output",
        blocks: [
          {
            kind: "heading",
            title: en(found.title),
            subtitle: `${en(found.category)} · ${found.slug}`,
          },
          { kind: "text", text: en(found.description) || en(found.shortDesc) },
          {
            kind: "badges",
            title: "Tech Stack",
            items: found.tech || found.skills || [],
          },
          { kind: "links", links },
        ],
      };
    }

    case "skills": {
      const catalog = new Map();
      for (const group of content.skills.groups) {
        const labels = [...group.highlights, ...group.examples.flatMap(example => example.items)];
        for (const label of labels) catalog.set(label, [catalog.get(label), group.role, group.title].filter(Boolean).join(" "));
      }
      for (const skill of content.skills.skillList) {
        const name = en(skill.name);
        catalog.set(name, [catalog.get(name), en(skill.focus), en(skill.desc)].filter(Boolean).join(" "));
      }
      const filtered = Array.from(catalog.keys()).filter(name =>
        !argLower || `${name} ${catalog.get(name)}`.toLowerCase().includes(argLower)
      );

      if (filtered.length === 0) {
        return {
          action: "output",
          blocks: [{ kind: "text", tone: "muted", text: `No skills matched "${arg}".` }],
        };
      }

      return {
        action: "output",
        blocks: [
          {
            kind: "badges",
            title: arg ? `Skills matching "${arg}" (${filtered.length})` : `Technical Skills (${filtered.length})`,
            items: filtered,
          },
        ],
      };
    }

    case "experience": {
      const items = content.experience?.items || [];
      return {
        action: "output",
        blocks: [
          {
            kind: "timeline",
            title: en(content.experience?.title) || "Experience",
            items: items.map((item) => ({
              period: en(item.duration),
              heading: `${en(item.role)} — ${en(item.company)}`,
              detail: en(item.description),
            })),
          },
        ],
      };
    }

    case "education": {
      const items = content.education?.items || [];
      return {
        action: "output",
        blocks: [
          {
            kind: "timeline",
            title: en(content.education?.title) || "Education",
            items: items.map((item) => ({
              period: en(item.year),
              heading: en(item.title),
              detail: en(item.place),
            })),
          },
        ],
      };
    }

    case "contact":
      return {
        action: "output",
        blocks: [
          {
            kind: "contact",
            email: contactEmail,
            location: en(content.contact?.address),
            links: [
              { label: "GitHub", href: en(content.contact?.githubLink), external: true },
              { label: "LinkedIn", href: en(content.contact?.linkedinLink), external: true },
              { label: "Contact Section →", href: "/#contact", external: false },
            ],
          },
        ],
      };

    case "theme": {
      if (argLower !== "dark" && argLower !== "light") {
        return {
          action: "error",
          blocks: [{ kind: "text", tone: "error", text: "Usage: theme <dark|light>" }],
        };
      }
      return {
        action: "theme",
        theme: argLower,
        blocks: [{ kind: "text", tone: "accent", text: `Theme set to ${argLower} mode.` }],
      };
    }

    case "open": {
      const routeMap = {
        home: "/",
        "/": "/",
        projects: "/projects",
        "/projects": "/projects",
        contact: "/#contact",
        "/contact": "/#contact",
        skills: "/#skills",
        experience: "/#experience",
        education: "/#education",
        about: "/#about",
      };
      const matchedProject = getProjects().find((p) => p.slug.toLowerCase() === argLower);
      const target = routeMap[argLower] || (matchedProject ? `/projects/${matchedProject.slug}` : null);

      if (!target) {
        return {
          action: "error",
          blocks: [
            {
              kind: "text",
              tone: "error",
              text: "Usage: open <home|projects|contact|skills|experience|education|project-slug>",
            },
          ],
        };
      }
      return {
        action: "navigate",
        href: target,
        blocks: [{ kind: "text", tone: "accent", text: `Opening ${target}...` }],
      };
    }

    default:
      return {
        action: "error",
        blocks: [
          {
            kind: "text",
            tone: "error",
            text: `Command not found: "${cmd}". Type 'help' to see available commands.`,
          },
        ],
      };
  }
}
