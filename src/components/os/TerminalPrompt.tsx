"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

type Line = { kind: "input" | "out" | "err" | "hint"; text: string };

const SECTIONS: Record<string, string> = {
  about: "about",
  journey: "journey",
  work: "work",
  skills: "skills",
  projects: "projects",
  places: "places",
  contact: "contact",
};

const COMMANDS = [
  "help",
  "ls",
  "cd",
  "whoami",
  "uptime",
  "date",
  "resume",
  "mail",
  "contact",
  "github",
  "linkedin",
  "skills",
  "work",
  "journey",
  "about",
  "projects",
  "theme",
  "clear",
];

/** Longest string that all candidates start with — what a real shell fills in. */
function commonPrefix(values: string[]) {
  if (values.length === 0) return "";
  return values.reduce((prefix, value) => {
    let i = 0;
    while (i < prefix.length && i < value.length && prefix[i] === value[i]) i++;
    return prefix.slice(0, i);
  });
}

const HELP: Line[] = [
  { kind: "out", text: "available commands" },
  { kind: "hint", text: "  ls                list sections" },
  { kind: "hint", text: "  cd <section>      jump to a section" },
  { kind: "hint", text: "  whoami            identity + current role" },
  { kind: "hint", text: "  uptime            years in the industry" },
  { kind: "hint", text: "  resume            open the résumé" },
  { kind: "hint", text: "  mail              copy contact address" },
  { kind: "hint", text: "  github | linkedin open profile" },
  { kind: "hint", text: "  theme             toggle phosphor / paper" },
  { kind: "hint", text: "  clear             clear this log" },
  { kind: "hint", text: "  tab completes · ↑/↓ history" },
];

export function TerminalPrompt({
  email,
  github,
  linkedin,
  expStart,
}: {
  email: string;
  github: string;
  linkedin: string;
  expStart: string;
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");
  const [log, setLog] = useState<Line[]>([
    { kind: "hint", text: "type 'help' for commands, or just scroll." },
  ]);
  const history = useRef<string[]>([]);
  const historyIdx = useRef(-1);

  function push(lines: Line[]) {
    setLog((prev) => [...prev, ...lines].slice(-40));
  }

  function goto(section: string) {
    const el = document.getElementById(section);
    if (!el) return false;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    return true;
  }

  function uptime() {
    const start = new Date(expStart);
    const now = new Date();
    let years = now.getFullYear() - start.getFullYear();
    let months = now.getMonth() - start.getMonth();
    if (months < 0) {
      years -= 1;
      months += 12;
    }
    return `${years}y ${months}m in the industry — currently Senior Software Engineer, Danaher (HemoCue).`;
  }

  function run(raw: string) {
    const cmd = raw.trim();
    if (!cmd) return;
    push([{ kind: "input", text: cmd }]);
    history.current.unshift(cmd);
    historyIdx.current = -1;

    const [name, ...rest] = cmd.toLowerCase().split(/\s+/);
    const arg = rest.join(" ");

    switch (name) {
      case "help":
      case "?":
        push(HELP);
        break;

      case "ls":
      case "dir":
        push([{ kind: "out", text: Object.keys(SECTIONS).join("  ") + "  resume" }]);
        break;

      case "cd":
      case "open":
      case "goto": {
        if (arg === "resume" || arg === "/resume") {
          router.push("/resume");
          break;
        }
        const target = SECTIONS[arg];
        if (target && goto(target)) push([{ kind: "out", text: `~/${target}` }]);
        else push([{ kind: "err", text: `no such section: ${arg || "(none)"}` }]);
        break;
      }

      case "whoami":
        push([
          { kind: "out", text: "Sai Chaitanya Reddy Ganugapenta" },
          { kind: "hint", text: "full-stack engineer · Bangalore, IN" },
          { kind: "hint", text: "java · spring boot · react · typescript · postgresql · aws" },
        ]);
        break;

      case "uptime":
        push([{ kind: "out", text: uptime() }]);
        break;

      case "date":
        push([
          {
            kind: "out",
            text: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }) + " IST",
          },
        ]);
        break;

      case "resume":
        push([{ kind: "out", text: "opening /resume" }]);
        router.push("/resume");
        break;

      case "mail":
      case "contact":
        navigator.clipboard?.writeText(email).catch(() => {});
        push([{ kind: "out", text: `${email} — copied to clipboard` }]);
        goto("contact");
        break;

      case "github":
        push([{ kind: "out", text: github }]);
        window.open(github, "_blank", "noopener,noreferrer");
        break;

      case "linkedin":
        push([{ kind: "out", text: linkedin }]);
        window.open(linkedin, "_blank", "noopener,noreferrer");
        break;

      case "skills":
      case "work":
      case "journey":
      case "about":
      case "projects":
      case "places":
        goto(name);
        push([{ kind: "out", text: `~/${name}` }]);
        break;

      case "theme": {
        const root = document.documentElement;
        const next = root.dataset.theme === "light" ? "dark" : "light";
        if (next === "light") root.dataset.theme = "light";
        else delete root.dataset.theme;
        try {
          localStorage.setItem("theme", next);
        } catch {
          /* storage blocked — the toggle still applies for this page view */
        }
        push([{ kind: "out", text: `theme → ${next === "light" ? "paper" : "phosphor"}` }]);
        break;
      }

      case "clear":
        setLog([]);
        break;

      case "sudo":
        push([
          { kind: "out", text: rest[0] === "hire" ? "permission granted." : "nice try." },
          { kind: "hint", text: `reach me at ${email}` },
        ]);
        break;

      default:
        push([{ kind: "err", text: `command not found: ${name} — try 'help'` }]);
    }
  }

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="panel mt-10 cursor-text px-4 pt-5 pb-4 text-xs sm:text-sm"
    >
      <span className="panel-label text-[11px] uppercase tracking-[0.14em] text-slate">
        shell
      </span>

      <div className="space-y-1">
        {log.map((line, i) => (
          <p key={i} className="leading-6 break-words">
            {line.kind === "input" && (
              <>
                <span className="text-phosphor">$ </span>
                <span className="text-graphite">{line.text}</span>
              </>
            )}
            {line.kind === "out" && <span className="text-graphite">{line.text}</span>}
            {line.kind === "hint" && (
              <span className="whitespace-pre-wrap text-slate">{line.text}</span>
            )}
            {line.kind === "err" && <span className="text-alert">{line.text}</span>}
          </p>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          run(value);
          setValue("");
        }}
        className="mt-2 flex items-center gap-2"
      >
        <label htmlFor="shell-input" className="text-phosphor glow">
          $
        </label>
        <input
          id="shell-input"
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Tab") {
              e.preventDefault();
              const parts = value.split(/\s+/);
              const completingArg = parts.length > 1;
              const word = parts[parts.length - 1] ?? "";
              const pool = completingArg
                ? [...Object.keys(SECTIONS), "resume"]
                : COMMANDS;
              const matches = pool.filter((c) => c.startsWith(word.toLowerCase()));
              if (matches.length === 0) return;

              const completion = matches.length === 1 ? matches[0] : commonPrefix(matches);
              parts[parts.length - 1] = completion;
              setValue(parts.join(" ") + (matches.length === 1 ? " " : ""));
              if (matches.length > 1) push([{ kind: "hint", text: matches.join("  ") }]);
              return;
            }
            if (e.key === "Enter") {
              // Handled here rather than via implicit form submission, which
              // browsers skip in some single-field/IME cases.
              e.preventDefault();
              run(value);
              setValue("");
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              const next = Math.min(historyIdx.current + 1, history.current.length - 1);
              if (next >= 0) {
                historyIdx.current = next;
                setValue(history.current[next]);
              }
            } else if (e.key === "ArrowDown") {
              e.preventDefault();
              const next = historyIdx.current - 1;
              historyIdx.current = next;
              setValue(next >= 0 ? history.current[next] : "");
            }
          }}
          spellCheck={false}
          autoComplete="off"
          aria-label="Terminal command input"
          placeholder="help"
          className="w-full bg-transparent text-graphite outline-none placeholder:text-slate/50"
        />
      </form>
    </div>
  );
}
