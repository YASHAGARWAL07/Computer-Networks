"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import * as motion from "framer-motion/client";
import {
  ArrowUp,
  BookOpen,
  Bookmark,
  Check,
  ChevronDown,
  ChevronRight,
  FileQuestion,
  FileText,
  Home,
  Library,
  ListChecks,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Printer,
  Search,
  Sun,
  X,
} from "lucide-react";
import {
  type FormEvent,
  type ReactNode,
  useEffect,
  useMemo,
  useState,
} from "react";
import { searchIndex, units } from "@/lib/curriculum";

type TocItem = { id: string; label: string };

type SiteShellProps = {
  children: ReactNode;
  showSidebar?: boolean;
  toc?: TocItem[];
  currentSlug?: string;
  minutes?: number;
};

const quickLinks = [
  { href: "/important-questions", label: "Important Questions", icon: FileQuestion },
  { href: "/interview-questions", label: "Interview Questions", icon: ListChecks },
  { href: "/cheat-sheets", label: "Cheat Sheets", icon: FileText },
  { href: "/glossary", label: "Glossary", icon: Library },
];

function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Computer Networks Notes home">
      <span className="brand-monogram" aria-hidden="true">CN</span>
      <span className="brand-copy">
        <strong>Network Notes.</strong>
        <small>Personal knowledge base</small>
      </span>
    </Link>
  );
}

function Sidebar({
  pathname,
  progress,
  collapsed = false,
  close,
  expand,
}: {
  pathname: string;
  progress: number;
  collapsed?: boolean;
  close?: () => void;
  expand?: () => void;
}) {
  const [openUnits, setOpenUnits] = useState<number[]>(() => {
    const active = units.find((unit) => pathname.includes(unit.slug) || unit.topics.some((t) => pathname.endsWith(t.slug)));
    return active ? [active.id] : [1];
  });

  const toggle = (id: number) => {
    if (collapsed) {
      setOpenUnits((current) => current.includes(id) ? current : [...current, id]);
      expand?.();
      return;
    }
    setOpenUnits((current) =>
      current.includes(id) ? current.filter((entry) => entry !== id) : [...current, id]
    );
  };

  return (
    <nav className="sidebar-nav" aria-label="Course navigation">
      <div className="sidebar-identity">
        <span>CN</span>
        <div><strong>Computer Networks</strong><small>Yash Agarwal · Notes</small></div>
      </div>
      <p className="nav-label">Contents</p>
      <Link className={`nav-row ${pathname === "/" ? "active" : ""}`} href="/" onClick={close} title="Overview">
        <span className="sidebar-icon"><Home size={18} /></span>
        <span className="sidebar-topic-number">00</span><span className="sidebar-label-text">Overview</span>
      </Link>
      <Link className={`nav-row ${pathname === "/topics/introduction" ? "active" : ""}`} href="/topics/introduction" onClick={close} title="Introduction">
        <span className="sidebar-icon"><BookOpen size={18} /></span>
        <span className="sidebar-topic-number">01</span><span className="sidebar-label-text">Introduction</span>
      </Link>

      <p className="nav-label nav-label-spaced">Course</p>
      {units.map((unit) => {
        const expanded = openUnits.includes(unit.id);
        const active = pathname.includes(unit.slug) || unit.topics.some((entry) => pathname.endsWith(entry.slug));
        return (
          <div className="unit-nav" key={unit.id}>
            <button
              className={`unit-toggle ${active ? "active" : ""}`}
              onClick={() => toggle(unit.id)}
              aria-expanded={expanded}
              title={`Unit ${unit.id}: ${unit.title}`}
            >
              <span className="unit-collapsed-icon"><BookOpen size={18} /><small>{unit.id}</small></span>
              <span className="unit-toggle-copy">
                <small>Unit {unit.id}</small>
                {unit.title}
              </span>
              <ChevronDown className={expanded ? "rotated" : ""} size={15} />
            </button>
            <>
              {expanded && (
                <motion.div
                  className="topic-links"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Link href={`/${unit.slug}`} onClick={close} className={pathname === `/${unit.slug}` ? "active" : ""}>
                    <span className="sidebar-topic-number">00</span><span className="sidebar-label-text">Unit overview</span>
                  </Link>
                  {unit.topics.map((entry, index) => (
                    <Link
                      href={`/topics/${entry.slug}`}
                      onClick={close}
                      className={pathname.endsWith(`/topics/${entry.slug}`) ? "active" : ""}
                      key={entry.slug}
                    >
                      <span className="sidebar-topic-number">{String(index + 1).padStart(2, "0")}</span>
                      <span className="sidebar-label-text">{entry.title}</span>
                    </Link>
                  ))}
                </motion.div>
              )}
            </>
          </div>
        );
      })}

      <p className="nav-label nav-label-spaced">Reference</p>
      {quickLinks.map(({ href, label, icon: Icon }) => (
        <Link className={`nav-row ${pathname === href ? "active" : ""}`} href={href} onClick={close} key={href} title={label}>
          <span className="sidebar-icon"><Icon size={18} /></span>
          <span className="sidebar-label-text">{label}</span>
        </Link>
      ))}
      <Link className={`nav-row ${pathname === "/quiz" ? "active" : ""}`} href="/quiz" onClick={close} title="Unit Quizzes">
        <span className="sidebar-icon"><ListChecks size={18} /></span>
        <span className="sidebar-label-text">Unit Quizzes</span>
      </Link>
      <Link className={`nav-row ${pathname === "/flashcards" ? "active" : ""}`} href="/flashcards" onClick={close} title="Flashcards">
        <span className="sidebar-icon"><FileText size={18} /></span>
        <span className="sidebar-label-text">Flashcards</span>
      </Link>
      <div className="sidebar-footer-note"><span>56 structured topics</span><span>{progress}% page read</span></div>
    </nav>
  );
}

function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [recent, setRecent] = useState<string[]>([]);

  useEffect(() => {
    if (open) {
      const stored = window.localStorage.getItem("cn-recent-searches");
      setRecent(stored ? JSON.parse(stored) : []);
    }
  }, [open]);

  const results = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return searchIndex.slice(0, 6);
    return searchIndex
      .filter((entry) => `${entry.title} ${entry.description} ${entry.group}`.toLowerCase().includes(value))
      .slice(0, 8);
  }, [query]);

  const navigate = (href: string, title: string) => {
    const next = [title, ...recent.filter((entry) => entry !== title)].slice(0, 4);
    window.localStorage.setItem("cn-recent-searches", JSON.stringify(next));
    setRecent(next);
    onClose();
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    router.push(href);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (results[0]) navigate(results[0].href, results[0].title);
  };

  return (
    <>
      {open && (
        <motion.div className="dialog-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={onClose}>
          <motion.div
            className="search-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Search all notes"
            initial={{ opacity: 0, y: -18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <form className="dialog-search" onSubmit={submit}>
              <Search size={20} />
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search protocols, layers, devices…"
                aria-label="Search notes"
              />
              <button type="button" className="icon-button" onClick={onClose} aria-label="Close search"><X size={18} /></button>
            </form>
            {!query && recent.length > 0 && (
              <div className="recent-searches">
                <span>Recent</span>
                {recent.map((entry) => (
                  <button key={entry} onClick={() => setQuery(entry)}>{entry}</button>
                ))}
              </div>
            )}
            <div className="search-results">
              <p>{query ? `${results.length} results` : "Suggested topics"}</p>
              {results.length ? results.map((entry) => (
                <button key={entry.href} onClick={() => navigate(entry.href, entry.title)}>
                  <span><strong>{entry.title}</strong><small>{entry.description}</small></span>
                  <em>{entry.group}</em>
                  <ChevronRight size={16} />
                </button>
              )) : (
                <div className="empty-results"><Search size={24} /><strong>No matching notes</strong><span>Try “TCP”, “routing”, or “port”.</span></div>
              )}
            </div>
            <footer><span><kbd>↵</kbd> open first result</span><span><kbd>Esc</kbd> close</span></footer>
          </motion.div>
        </motion.div>
      )}
    </>
  );
}

function ReadingAside({ toc = [], progress, minutes = 8 }: { toc?: TocItem[]; progress: number; minutes?: number }) {
  const [active, setActive] = useState(toc[0]?.id ?? "");

  useEffect(() => {
    if (!toc.length) return;
    const onScroll = () => {
      let current = toc[0]?.id ?? "";
      for (const item of toc) {
        const element = document.getElementById(item.id);
        if (element && element.getBoundingClientRect().top <= 150) current = item.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [toc]);

  return (
    <aside className="reading-aside">
      <div className="reading-meta"><span>{minutes} min read</span><span>{progress}% read</span></div>
      <div className="toc">
        <p>On this page</p>
        {toc.map((item) => (
          <a href={`#${item.id}`} className={active === item.id ? "active" : ""} key={item.id}>{item.label}</a>
        ))}
      </div>
    </aside>
  );
}

export function SiteShell({ children, showSidebar = true, toc, currentSlug, minutes }: SiteShellProps) {
  const pathname = usePathname();
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [progress, setProgress] = useState(0);
  const [bookmarked, setBookmarked] = useState(false);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("cn-theme") as "light" | "dark" | null;
    const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    setTheme(savedTheme ?? preferred);
  }, []);

  useEffect(() => {
    setSidebarCollapsed(window.localStorage.getItem("cn-sidebar-collapsed") === "true");
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("cn-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (!currentSlug) return;
    const bookmarks: string[] = JSON.parse(window.localStorage.getItem("cn-bookmarks") ?? "[]");
    const completed: string[] = JSON.parse(window.localStorage.getItem("cn-completed") ?? "[]");
    setBookmarked(bookmarks.includes(currentSlug));
    setComplete(completed.includes(currentSlug));
    const viewed: string[] = JSON.parse(window.localStorage.getItem("cn-recently-viewed") ?? "[]");
    window.localStorage.setItem("cn-recently-viewed", JSON.stringify([currentSlug, ...viewed.filter((item) => item !== currentSlug)].slice(0, 8)));
  }, [currentSlug]);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    setMenuOpen(false);
    setProgress(0);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const available = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(available > 0 ? Math.min(100, Math.round((window.scrollY / available) * 100)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === "Escape") {
        setSearchOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const toggleBookmark = () => {
    if (!currentSlug) return;
    const current: string[] = JSON.parse(window.localStorage.getItem("cn-bookmarks") ?? "[]");
    const next = current.includes(currentSlug) ? current.filter((item) => item !== currentSlug) : [...current, currentSlug];
    window.localStorage.setItem("cn-bookmarks", JSON.stringify(next));
    setBookmarked(next.includes(currentSlug));
  };

  const toggleComplete = () => {
    if (!currentSlug) return;
    const current: string[] = JSON.parse(window.localStorage.getItem("cn-completed") ?? "[]");
    const next = current.includes(currentSlug) ? current.filter((item) => item !== currentSlug) : [...current, currentSlug];
    window.localStorage.setItem("cn-completed", JSON.stringify(next));
    setComplete(next.includes(currentSlug));
  };

  const toggleSidebar = () => {
    setSidebarCollapsed((current) => {
      const next = !current;
      window.localStorage.setItem("cn-sidebar-collapsed", String(next));
      return next;
    });
  };

  const expandSidebar = () => {
    window.localStorage.setItem("cn-sidebar-collapsed", "false");
    setSidebarCollapsed(false);
  };

  return (
    <div className={`app-shell ${showSidebar && sidebarCollapsed ? "sidebar-collapsed" : ""}`}>
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <header className="site-header">
        <div className="header-left">
          {showSidebar && <button className="mobile-menu icon-button" onClick={() => setMenuOpen(true)} aria-label="Open navigation"><Menu size={20} /></button>}
          {showSidebar && (
            <button className="desktop-sidebar-toggle icon-button" onClick={toggleSidebar} aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}>
              {sidebarCollapsed ? <PanelLeftOpen size={19} /> : <PanelLeftClose size={19} />}
            </button>
          )}
          <Brand />
        </div>
        <button className="search-trigger" onClick={() => setSearchOpen(true)}>
          <Search size={17} /><span>Search all notes…</span><kbd>⌘ K</kbd>
        </button>
        <div className="header-actions">
          {currentSlug && <button className={`icon-button ${bookmarked ? "selected" : ""}`} onClick={toggleBookmark} aria-label={bookmarked ? "Remove bookmark" : "Bookmark this topic"}><Bookmark size={18} fill={bookmarked ? "currentColor" : "none"} /></button>}
          <button className="icon-button" onClick={() => setTheme(theme === "light" ? "dark" : "light")} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}>
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </div>
      </header>

      {showSidebar && (
        <aside className="left-sidebar">
          <Sidebar pathname={pathname} progress={progress} collapsed={sidebarCollapsed} expand={expandSidebar} />
        </aside>
      )}
      <>
        {menuOpen && (
          <motion.div className="mobile-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={() => setMenuOpen(false)}>
            <motion.aside className="mobile-drawer" initial={{ x: -320 }} animate={{ x: 0 }} exit={{ x: -320 }} transition={{ type: "spring", stiffness: 320, damping: 32 }} onMouseDown={(event) => event.stopPropagation()}>
              <div className="drawer-head"><Brand /><button className="icon-button" onClick={() => setMenuOpen(false)} aria-label="Close navigation"><PanelLeftClose size={19} /></button></div>
              <Sidebar pathname={pathname} progress={progress} close={() => setMenuOpen(false)} />
            </motion.aside>
          </motion.div>
        )}
      </>

      <main className={`${showSidebar ? "with-sidebar" : ""} ${toc?.length ? "with-toc" : ""}`}>{children}</main>
      {toc?.length ? <ReadingAside toc={toc} progress={progress} minutes={minutes} /> : null}

      {currentSlug && (
        <div className="floating-tools">
          <button onClick={toggleComplete} className={complete ? "complete" : ""}><Check size={16} /> {complete ? "Completed" : "Mark complete"}</button>
          <button onClick={() => window.print()} aria-label="Print or save as PDF"><Printer size={16} /></button>
        </div>
      )}
      {progress > 20 && <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"><ArrowUp size={18} /></button>}
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
