"use client";

import { useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import content from "../i18n/content.json";
import useT from "../i18n/useT";

const SKILL_ICONS = {
  Python: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  FastAPI: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
  PostgreSQL: "/skills/postgresql.svg",
  Redis: "/skills/redis.svg",
  LangChain: "/skills/langchain.svg",
  OpenCV: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg",
  TensorFlow: "/skills/tensorflow.svg",
  Git: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  Docker: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  "Next.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  React: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  "Hugging Face": "https://huggingface.co/front/assets/huggingface_logo-noborder.svg",
  "Scikit-learn": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg",
  MongoDB: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  Flask: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg",
};

const INVERT_IN_DARK = new Set(["Flask", "Next.js", "LangChain", "Pinecone"]);

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.04 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
};

const reducedContainerVariants = {
  hidden: { opacity: 1 },
  show: { opacity: 1 },
};

const reducedItemVariants = {
  hidden: { opacity: 1, y: 0, scale: 1 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0 } },
};

/**
 * Recreates the v1 animated 8-column skill tile grid with full-color
 * brand icons, staggered scroll reveal, and hover lift/scale motion.
 */
const subscribeNoop = () => () => {};
const useIsHydrated = () => useSyncExternalStore(subscribeNoop, () => true, () => false);

export default function Skills() {
  const txt = useT();

  const skillsRef = useRef(null);
  const inView = useInView(skillsRef, { once: true, margin: "-40px" });
  const isHydrated = useIsHydrated();
  const prefersReducedMotion = useReducedMotion();
  const shouldReduceMotion = isHydrated && Boolean(prefersReducedMotion);

  const skills = content.skills.skillList;
  if (!Array.isArray(skills) || skills.length === 0) return null;


  return (
    <section
      id="skills"
      ref={skillsRef}
      aria-labelledby="skills-title"
      className="mx-auto max-w-7xl scroll-mt-20 px-4 pb-20 sm:px-6 md:pb-28 lg:px-8"
    >
      <header className="mb-10 max-w-2xl text-left sm:mb-12">
        <h2
          id="skills-title"
          className="mb-3 text-3xl font-bold tracking-tight text-royal-navy dark:text-soft-ivory sm:text-4xl lg:text-5xl"
        >
          {txt("skills.title")}
        </h2>
        <p className="text-base leading-relaxed text-royal-navy/80 dark:text-soft-ivory/80 sm:text-lg">
          {txt("skills.subtitle")}
        </p>
      </header>

      <motion.ul
        role="list"
        variants={shouldReduceMotion ? reducedContainerVariants : containerVariants}
        initial={shouldReduceMotion ? false : "hidden"}
        animate={shouldReduceMotion ? "show" : inView ? "show" : "hidden"}
        className="grid grid-cols-3 gap-3.5 sm:grid-cols-4 sm:gap-4 md:grid-cols-6 lg:grid-cols-8"
      >
        {skills.map(({ name, focus, desc }) => {
          const enName = name.en;
          const label = enName;
          const detail = focus ?? desc;
          const titleHint = detail ? detail.en : label;
          const iconSrc = SKILL_ICONS[enName];
          const shouldInvert = INVERT_IN_DARK.has(enName);

          return (
            <motion.li
              key={enName}
              variants={shouldReduceMotion ? reducedItemVariants : itemVariants}
              whileHover={shouldReduceMotion ? undefined : { y: -6, scale: 1.05 }}
              transition={shouldReduceMotion ? { duration: 0 } : { type: "spring", stiffness: 360, damping: 24 }}
              title={titleHint}
              className="group flex cursor-default flex-col items-center justify-center rounded-xl border border-royal-navy/10 bg-white p-4 shadow-sm transition-[border-color,box-shadow] hover:border-muted-gold hover:shadow-md dark:border-champagne-gold/20 dark:bg-royal-navy dark:hover:border-champagne-gold dark:hover:shadow-champagne-gold/10"
            >
              {enName === "Pinecone" ? (
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="mb-2.5 h-9 w-9 text-royal-navy transition-transform duration-300 group-hover:scale-110 dark:text-champagne-gold"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2.5 18 7.5 12 12.5 6 7.5Z" />
                  <path d="M6 12.5 12 17.5 18 12.5" />
                  <path d="M7.5 16.5 12 21.5 16.5 16.5" />
                </svg>
              ) : (
                iconSrc && (
                  <Image
                    src={iconSrc}
                    alt=""
                    width={36}
                    height={36}
                    unoptimized
                    loading="lazy"
                    className={`mb-2.5 h-9 w-9 object-contain transition-transform duration-300 group-hover:scale-110 ${
                      shouldInvert ? "dark:invert" : ""
                    }`}
                  />
                )
              )}
              <span className="text-center font-mono text-[11px] leading-tight text-royal-navy/75 transition-colors group-hover:text-royal-navy dark:text-soft-ivory/80 dark:group-hover:text-soft-ivory">
                {label}
              </span>
            </motion.li>
          );
        })}
      </motion.ul>
    </section>
  );
}
