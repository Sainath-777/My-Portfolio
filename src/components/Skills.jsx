import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight, BookOpen, Boxes, Braces, Cable, ChevronDown, Database, Focus,
  ChartNoAxesColumn, CircleCheck, ClipboardCheck, Gauge, GitMerge, Layers3, ListOrdered,
  Network, PanelsTopLeft, Radio, ScanEye, Search, ShieldCheck, SlidersHorizontal, Waypoints,
} from "lucide-react";
import content from "../i18n/content.json";
import styles from "./Skills.module.css";

const projects = new Map(content.projects.projectList.map(project => [project.slug, project]));
const groups = {
  retrieval: { icon: Waypoints, short: "Retrieval & RAG", caption: "Two searches feed one ranked list.", project: "documind-enterprise" },
  modeling: { icon: ScanEye, short: "Models & vision", caption: "A query image compared with class prototypes.", project: "dermproto-edl" },
  systems: { icon: Database, short: "APIs & databases", caption: "One booking connects three records.", project: "doc2u" },
  applications: { icon: PanelsTopLeft, short: "Interfaces & visualization", caption: "Retrieved records become an explorable graph.", project: "rag-clinical-decision-support" },
};

const logos = {
  Pinecone: "pinecone-white", Redis: "redis", PyTorch: "pytorch", OpenCV: "opencv",
  TensorFlow: "tensorflow", Python: "python", FastAPI: "fastapi", PostgreSQL: "postgresql",
  TypeScript: "typescript", React: "react", "Next.js 16": "nextjs", Streamlit: "streamlit",
};
const glyphs = {
  "Hybrid retrieval (vector and full-text)": Search, "Reciprocal rank fusion (RRF)": GitMerge,
  "Cross-encoder reranking": Layers3, FAISS: Boxes, DINOv2: ScanEye,
  "Few-shot episodic learning": Layers3, "Uncertainty quantification": Focus,
  "REST API design": Cable, "Server-sent events (SSE)": Radio, "Node.js": Braces,
  Gradio: PanelsTopLeft, NetworkX: Network,
  "Cohere Rerank": ListOrdered, SentenceTransformers: Network, RAGAS: ClipboardCheck,
  YOLOv5: Focus, "Transfer learning": Waypoints, "Calibration analysis (ECE)": Gauge,
  SQLAlchemy: Database, "Role-based access control (RBAC)": ShieldCheck, "Schema validation": CircleCheck,
  Plotly: ChartNoAxesColumn, "TanStack Query": GitMerge, "Tailwind CSS": SlidersHorizontal,
};
const shortNames = {
  "Hybrid retrieval (vector and full-text)": "Hybrid retrieval",
  "Reciprocal rank fusion (RRF)": "Rank fusion (RRF)",
  "Role-based access control (RBAC)": "Role-based access control",
};

function Diagram({ id }) {
  const card = (x, y, w, h) => <rect x={x} y={y} width={w} height={h} rx="6" className={styles.plate} />;
  const dot = (x, y, r = 4) => <circle cx={x} cy={y} r={r} className={styles.dot} />;
  const text = (x, y, value) => <text x={x} y={y} className={styles.diagramText}>{value}</text>;
  const paths = {
    retrieval: "M51 65 H66 Q72 65 72 59 V39 Q72 33 78 33 H93 M51 65 H66 Q72 65 72 71 V91 Q72 97 78 97 H93 M157 33 H170 Q176 33 176 39 V59 Q176 65 182 65 H208 M157 97 H170 Q176 97 176 91 V71 Q176 65 182 65 H208",
    modeling: "M134 72 L67 45 M134 72 L210 89",
    systems: "M88 65 H134 M134 65 V33 Q134 27 140 27 H176 M134 65 H176 M134 65 V97 Q134 103 140 103 H176",
    applications: "M68 42 H83 Q90 42 90 49 V59 Q90 65 97 65 H123 M68 65 H123 M68 88 H83 Q90 88 90 82 V71 Q90 65 97 65 H123 M130 65 H160 M185 65 L217 35 M185 65 L232 73 M185 65 L208 98 M185 65 L167 92",
  };
  return (
    <svg viewBox="0 0 266 132" className={styles.diagram} aria-hidden="true" fill="none">
      <path d={paths[id]} className={styles.track} />
      <path d={paths[id]} className={styles.trace} pathLength="1" />
      <path d={paths[id]} className={styles.signal} pathLength="1" />
      {id === "retrieval" && <>
        {card(9, 51, 43, 28)}{text(30, 69, "Query")}
        {card(92, 19, 66, 28)}{text(125, 37, "Vector")}
        {card(92, 83, 66, 28)}{text(125, 101, "Keyword")}
        {card(207, 40, 48, 50)}<path d="M217 53h26m-26 11h20m-20 11h13" className={styles.ink} />
      </>}
      {id === "modeling" && <>
        <g className={styles.contour}><ellipse cx="67" cy="45" rx="44" ry="29"/><ellipse cx="210" cy="89" rx="39" ry="26"/></g>
        {[[46,40],[73,28],[90,52],[58,60],[192,83],[218,75],[226,102],[200,105]].map(([cx,cy])=><circle key={cx} cx={cx} cy={cy} r="3" className={styles.sample}/>)}
        {dot(67,45,5)}{dot(210,89,5)}<path d="m134 65 7 7-7 7-7-7z" className={styles.query}/>{text(134,99,"Query")}
      </>}
      {id === "systems" && <>
        {card(13, 50, 76, 30)}{text(51,69,"Booking")}{dot(134,65)}
        {[[27,"Visit"],[65,"Invoice"],[103,"Audit"]].map(([y,label])=><g key={label}>{card(176,y-13,70,26)}{text(211,y+4,label)}</g>)}
      </>}
      {id === "applications" && <>
        {card(15,23,54,83)}<path d="M25 42h31m-31 22h31m-31 23h31" className={styles.ink}/>
        {dot(129,65)}{card(157,13,98,103)}
        <path d="M185 65 L217 35 M185 65 L232 73 M185 65 L208 98 M185 65 L167 92" className={styles.ink}/>
        {dot(185,65,8)}{dot(217,35)}{dot(232,73)}{dot(208,98)}{dot(167,92)}
      </>}
    </svg>
  );
}

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="mx-auto max-w-7xl scroll-mt-20 px-4 pb-12 sm:px-6 md:pb-16 lg:px-8">
      <h2 id="skills-title" className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{content.skills.title.en}</h2>
      <fieldset className={styles.board}>
        <legend className="sr-only">Explore skills by field</legend>
        {content.skills.groups.map(({ id, title, role, highlights, examples }, index) => {
          const { icon: Icon, short, caption, project: slug } = groups[id];
          const featured = projects.get(slug);
          const evidence = examples.map(({ project: projectSlug, items }) => {
            const project = projects.get(projectSlug);
            const selected = new Set([...highlights, ...items]);
            return {
              project,
              tools: project.tech.filter(skill => selected.has(skill)),
              methods: project.skills.filter(skill => selected.has(skill)),
            };
          });
          return (
            <Fragment key={id}>
              <input type="radio" id={`field-${id}`} name="skill-field" aria-controls={`panel-${id}`} defaultChecked={index === 0} className={styles.control} />
              <label htmlFor={`field-${id}`} className={styles.tab}><Icon size={19} aria-hidden="true" />
                <span>{role}<small>{short}</small></span>
              </label>
              <article id={`panel-${id}`} aria-labelledby={`title-${id}`} className={styles.panel}>
                <div className={styles.feature}>
                  <Link href={`/projects/${slug}`} className={styles.figure}>
                    <span className={styles.figureTitle}>{featured.title.en}<ArrowUpRight size={17} aria-hidden="true" /></span>
                    <Diagram id={id} />
                    <span className={styles.caption}>{caption}</span>
                  </Link>
                  <div className={styles.palette}>
                    <h3 id={`title-${id}`} className="text-xl font-bold sm:text-2xl">{title}</h3>
                    <ul role="list" className={styles.tiles}>
                      {highlights.map(skill => {
                        const logo = logos[skill];
                        const Glyph = glyphs[skill] || Boxes;
                        const { project } = evidence.find(({ tools, methods }) => tools.includes(skill) || methods.includes(skill));
                        return (
                          <li key={skill}>
                            <Link href={`/projects/${project.slug}`} className={styles.tile} prefetch={false}
                              aria-label={`${skill} in ${project.title.en}`} title={`See ${skill} in ${project.title.en}`}>
                              <span className={styles.mark} data-logo={logo}>
                                {logo ? <Image src={`/skills/${logo}.svg`} alt="" width={28} height={28} unoptimized /> : <Glyph size={25} strokeWidth={1.7} aria-hidden="true" />}
                              </span>
                              <span>{shortNames[skill] || skill}</span>
                              <ArrowUpRight className={styles.tileArrow} size={13} aria-hidden="true" />
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
                <details className={styles.details}>
                  <summary><BookOpen size={16} aria-hidden="true" />Skills by project<ChevronDown size={16} aria-hidden="true" /></summary>
                  <ul className={styles.examples}>
                    {evidence.map(({ project, tools, methods }) => (
                      <li key={project.slug}>
                        <Link href={`/projects/${project.slug}`}>{project.title.en}{project.archiveYear && ` · ${project.archiveYear} archive`} <ArrowUpRight size={14} aria-hidden="true" /></Link>
                        <dl>
                          {tools.length > 0 && <><dt>Tools</dt><dd>{tools.join(" · ")}</dd></>}
                          {methods.length > 0 && <><dt>Methods</dt><dd>{methods.join(" · ")}</dd></>}
                        </dl>
                      </li>
                    ))}
                  </ul>
                </details>
              </article>
            </Fragment>
          );
        })}
      </fieldset>
    </section>
  );
}
