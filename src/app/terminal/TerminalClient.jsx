"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Copy, Maximize2, Minimize2, RotateCcw, Terminal as TerminalIcon } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { useTheme } from "../../context/ThemeContext";
import {
  QUICK_COMMAND_CHIPS,
  autocompleteTerminalInput,
  runTerminalCommand,
} from "../../lib/terminalCommands";

const WELCOME_ENTRY = {
  id: "welcome",
  command: null,
  blocks: [
    {
      kind: "heading",
      title: "G Sainath Reddy — Developer Terminal",
      subtitle: "Interactive CLI portfolio view · Type 'help' or click any command chip above.",
    },
  ],
};

function TerminalBlock({ block, onRunCommand, onCopyEmail, copiedEmail }) {
  switch (block.kind) {
    case "heading":
      return (
        <div className="space-y-0.5">
          <div className="font-semibold text-champagne-gold dark:text-royal-navy">{block.title}</div>
          {block.subtitle && (
            <div className="text-xs text-soft-ivory/75 dark:text-royal-navy/75">{block.subtitle}</div>
          )}
        </div>
      );

    case "text": {
      const toneClass =
        block.tone === "error"
          ? "text-red-300 dark:text-red-700"
          : block.tone === "accent"
            ? "text-champagne-gold dark:text-muted-gold"
            : block.tone === "muted"
              ? "text-soft-ivory/70 dark:text-royal-navy/70"
              : "text-soft-ivory/90 dark:text-royal-navy/90";
      return <p className={`leading-relaxed ${toneClass}`}>{block.text}</p>;
    }

    case "keyValue":
      return (
        <div className="space-y-1.5">
          {block.title && <div className="font-semibold text-champagne-gold dark:text-royal-navy">{block.title}</div>}
          <dl className="grid gap-1 sm:grid-cols-[minmax(11rem,auto)_1fr] sm:gap-x-4">
            {block.entries.map((entry) => (
              <div key={entry.key} className="contents">
                <dt className="font-semibold text-champagne-gold dark:text-muted-gold">{entry.key}</dt>
                <dd className="text-soft-ivory/85 dark:text-royal-navy/85">{entry.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      );

    case "list":
      return (
        <div className="space-y-1">
          {block.title && <div className="font-semibold text-champagne-gold dark:text-royal-navy">{block.title}</div>}
          <ul className="space-y-0.5 text-soft-ivory/85 dark:text-royal-navy/85">
            {block.items.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      );

    case "projects":
      return (
        <div className="space-y-2">
          {block.title && <div className="font-semibold text-champagne-gold dark:text-royal-navy">{block.title}</div>}
          <div className="space-y-2">
            {block.items.map((project) => (
              <div
                key={project.slug}
                className="flex flex-col gap-1 rounded-lg border border-champagne-gold/20 bg-deep-navy/70 p-2.5 dark:border-royal-navy/10 dark:bg-soft-ivory/70 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <div className="font-semibold text-soft-ivory dark:text-royal-navy">{project.title}</div>
                  <div className="text-xs text-soft-ivory/75 dark:text-royal-navy/75">
                    {project.category} · {project.shortDesc}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onRunCommand(`project ${project.slug}`)}
                  className="shrink-0 self-start rounded-md border border-champagne-gold/30 px-2.5 py-1 text-xs font-semibold text-champagne-gold hover:border-champagne-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-gold dark:border-royal-navy/15 dark:text-royal-navy dark:hover:border-muted-gold dark:focus-visible:outline-royal-navy sm:self-center cursor-pointer"
                >
                  project {project.slug}
                </button>
              </div>
            ))}
          </div>
        </div>
      );

    case "badges":
      return (
        <div className="space-y-1.5">
          {block.title && <div className="font-semibold text-champagne-gold dark:text-royal-navy">{block.title}</div>}
          <div className="flex flex-wrap gap-1.5">
            {block.items.map((item) => (
              <span
                key={item}
                className="rounded-md border border-champagne-gold/25 bg-deep-navy px-2 py-0.5 text-xs font-medium text-soft-ivory dark:border-royal-navy/15 dark:bg-soft-ivory dark:text-royal-navy"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      );

    case "timeline":
      return (
        <div className="space-y-2">
          {block.title && <div className="font-semibold text-champagne-gold dark:text-royal-navy">{block.title}</div>}
          <div className="space-y-2">
            {block.items.map((item, idx) => (
              <div key={idx} className="space-y-0.5 border-l-2 border-champagne-gold/60 pl-3">
                <div className="text-xs font-semibold text-champagne-gold dark:text-muted-gold">{item.period}</div>
                <div className="font-semibold text-soft-ivory dark:text-royal-navy">{item.heading}</div>
                <div className="text-xs text-soft-ivory/80 dark:text-royal-navy/80">{item.detail}</div>
              </div>
            ))}
          </div>
        </div>
      );

    case "contact":
      return (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-champagne-gold dark:text-royal-navy">Email:</span>
            <a href={`mailto:${block.email}`} className="text-soft-ivory underline underline-offset-4 dark:text-royal-navy">
              {block.email}
            </a>
            <button
              type="button"
              onClick={() => onCopyEmail(block.email)}
              className="inline-flex items-center gap-1 rounded-md border border-champagne-gold/30 px-2 py-0.5 text-xs font-semibold text-champagne-gold hover:border-champagne-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-gold dark:border-royal-navy/15 dark:text-royal-navy dark:hover:border-muted-gold dark:focus-visible:outline-royal-navy cursor-pointer"
            >
              {copiedEmail ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
              {copiedEmail ? "Copied" : "Copy"}
            </button>
          </div>
          {block.location && (
            <div className="text-soft-ivory/85 dark:text-royal-navy/85">
              <span className="font-semibold text-champagne-gold dark:text-royal-navy">Location:</span> {block.location}
            </div>
          )}
          <div className="flex flex-wrap gap-3 pt-1">
            {block.links.map((link) =>
              link.external ? (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-soft-ivory underline underline-offset-4 hover:text-champagne-gold dark:text-royal-navy dark:hover:text-muted-gold"
                >
                  {link.label} ↗
                </a>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-xs font-semibold text-soft-ivory underline underline-offset-4 hover:text-champagne-gold dark:text-royal-navy dark:hover:text-muted-gold"
                >
                  {link.label}
                </Link>
              )
            )}
          </div>
        </div>
      );

    case "links":
      return (
        <div className="flex flex-wrap gap-3 pt-1">
          {block.links.map((link) =>
            link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-soft-ivory underline underline-offset-4 hover:text-champagne-gold dark:text-royal-navy dark:hover:text-muted-gold"
              >
                {link.label} ↗
              </a>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs font-semibold text-soft-ivory underline underline-offset-4 hover:text-champagne-gold dark:text-royal-navy dark:hover:text-muted-gold"
              >
                {link.label}
              </Link>
            )
          )}
        </div>
      );

    default:
      return null;
  }
}

export default function TerminalClient() {
  const router = useRouter();
  const { setDark } = useTheme();
  const [entries, setEntries] = useState([WELCOME_ENTRY]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [fullWindow, setFullWindow] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const inputRef = useRef(null);
  const logRef = useRef(null);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [entries]);

  const execute = (rawCmd) => {
    const trimmed = String(rawCmd || "").trim();
    if (!trimmed) return;

    const nextHistory = [...history, trimmed];
    setHistory(nextHistory);
    setHistoryIndex(-1);
    setInput("");

    const result = runTerminalCommand(trimmed, { history: nextHistory });

    if (result.action === "clear") {
      setEntries([]);
      return;
    }
    if (result.action === "reset") {
      setEntries([WELCOME_ENTRY]);
      return;
    }
    if (result.action === "theme") {
      setDark(result.theme === "dark");
    } else if (result.action === "fullscreen") {
      setFullWindow(true);
    } else if (result.action === "minimize") {
      setFullWindow(false);
    }

    setEntries((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${prev.length}`,
        command: trimmed,
        blocks: result.blocks,
      },
    ]);

    if (result.action === "navigate" && result.href) {
      router.push(result.href);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    execute(input);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      setInput((prev) => autocompleteTerminalInput(prev));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex === -1) return;
      const nextIdx = historyIndex + 1;
      if (nextIdx >= history.length) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "l") {
      e.preventDefault();
      setEntries([]);
    }
  };

  const handleCopyEmail = async (email) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <div className="min-h-screen">
      {!fullWindow && <Navbar />}

      <main
        id="main-content"
        tabIndex={-1}
        className={
          fullWindow
            ? "mx-auto flex min-h-screen max-w-6xl flex-col px-3 py-4 outline-none sm:px-6"
            : "mx-auto max-w-5xl px-4 pt-24 pb-20 outline-none sm:px-6 sm:pt-28"
        }
      >
        {!fullWindow && (
          <header className="mb-6 space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-royal-navy/15 bg-white px-3 py-1 font-mono text-xs font-semibold text-royal-navy dark:border-champagne-gold/25 dark:bg-royal-navy dark:text-champagne-gold">
              <TerminalIcon size={14} aria-hidden="true" />
              <span>Interactive CLI Mode</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-royal-navy dark:text-soft-ivory sm:text-4xl">
              Developer Terminal
            </h1>
            <p className="max-w-2xl text-sm text-royal-navy/80 dark:text-soft-ivory/80 sm:text-base">
              Inspect projects, skills, experience, education, and contact details directly from the command line.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {QUICK_COMMAND_CHIPS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => {
                    execute(cmd);
                    inputRef.current?.focus();
                  }}
                  className="min-h-9 rounded-lg border border-royal-navy/15 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-royal-navy hover:border-muted-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal-navy dark:border-champagne-gold/25 dark:bg-royal-navy dark:text-soft-ivory dark:hover:border-champagne-gold dark:focus-visible:outline-champagne-gold cursor-pointer"
                >
                  $ {cmd}
                </button>
              ))}
            </div>
          </header>
        )}

        <section
          aria-label="Interactive developer terminal"
          onClick={() => inputRef.current?.focus()}
          className={`flex flex-col overflow-hidden rounded-2xl border border-champagne-gold/25 bg-royal-navy text-soft-ivory shadow-xl dark:border-royal-navy/15 dark:bg-white dark:text-royal-navy ${
            fullWindow ? "flex-1 min-h-[calc(100dvh-2rem)]" : "h-[28rem] sm:h-[32rem]"
          }`}
        >
          {/* Window Chrome */}
          <div className="flex min-h-11 items-center justify-between gap-2 border-b border-champagne-gold/20 bg-deep-navy px-3.5 py-2 font-mono text-xs text-soft-ivory/80 dark:border-royal-navy/10 dark:bg-soft-ivory dark:text-royal-navy/80 sm:px-5">
            <div className="flex shrink-0 items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-soft-ivory/50 dark:bg-royal-navy/50" aria-hidden="true" />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setFullWindow(false);
                }}
                aria-label="Minimize terminal"
                title="Minimize terminal"
                className="size-2.5 rounded-full bg-muted-gold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-gold dark:focus-visible:outline-royal-navy"
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setFullWindow((v) => !v);
                }}
                aria-label={fullWindow ? "Restore terminal window" : "Expand terminal to full window"}
                title={fullWindow ? "Restore terminal window" : "Expand terminal to full window"}
                className="size-2.5 rounded-full bg-champagne-gold cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-gold dark:focus-visible:outline-royal-navy"
              />
            </div>

            <span className="truncate font-semibold">sainath@dev:~/portfolio</span>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  execute("reset");
                  inputRef.current?.focus();
                }}
                className="inline-flex items-center gap-1 rounded-md border border-champagne-gold/25 px-2 py-1 text-[11px] font-semibold hover:border-champagne-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-gold dark:border-royal-navy/15 dark:hover:border-muted-gold dark:focus-visible:outline-royal-navy cursor-pointer"
                aria-label="Reset terminal"
              >
                <RotateCcw size={12} aria-hidden="true" />
                <span className="hidden sm:inline">reset</span>
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setFullWindow((v) => !v);
                  inputRef.current?.focus();
                }}
                className="inline-flex items-center gap-1 rounded-md border border-champagne-gold/25 px-2 py-1 text-[11px] font-semibold hover:border-champagne-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-gold dark:border-royal-navy/15 dark:hover:border-muted-gold dark:focus-visible:outline-royal-navy cursor-pointer"
                aria-label={fullWindow ? "Exit full window" : "Full window"}
              >
                {fullWindow ? <Minimize2 size={12} aria-hidden="true" /> : <Maximize2 size={12} aria-hidden="true" />}
                <span className="hidden sm:inline">{fullWindow ? "exit full" : "full window"}</span>
              </button>
            </div>
          </div>

          {/* Output Log */}
          <div
            ref={logRef}
            role="log"
            aria-live="polite"
            className="flex-1 space-y-4 overflow-y-auto p-4 font-mono text-xs sm:p-5 sm:text-sm"
          >
            {entries.map((entry) => (
              <div key={entry.id} className="space-y-2">
                {entry.command && (
                  <div className="flex items-center gap-2 font-semibold text-soft-ivory dark:text-royal-navy">
                    <span className="text-champagne-gold dark:text-muted-gold">➜ ~</span>
                    <span>{entry.command}</span>
                  </div>
                )}
                <div className="space-y-2 pl-0 sm:pl-4">
                  {entry.blocks.map((block, idx) => (
                    <TerminalBlock
                      key={idx}
                      block={block}
                      onRunCommand={(cmd) => {
                        execute(cmd);
                        inputRef.current?.focus();
                      }}
                      onCopyEmail={handleCopyEmail}
                      copiedEmail={copiedEmail}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Command Prompt Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-champagne-gold/20 bg-deep-navy/60 px-4 py-3 font-mono text-xs dark:border-royal-navy/10 dark:bg-soft-ivory/60 sm:px-5 sm:text-sm"
          >
            <span className="shrink-0 font-semibold text-champagne-gold dark:text-muted-gold" aria-hidden="true">
              ➜ ~
            </span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a command (e.g. help, projects, theme dark)..."
              aria-label="Terminal command input"
              autoCapitalize="off"
              autoComplete="off"
              spellCheck={false}
              className="min-w-0 flex-1 bg-transparent text-soft-ivory placeholder:text-soft-ivory/50 focus:outline-none dark:text-royal-navy dark:placeholder:text-royal-navy/50"
            />
          </form>
        </section>
      </main>

      {!fullWindow && <Footer />}
    </div>
  );
}
