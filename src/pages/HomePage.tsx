import { useMemo, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  FileText,
  Github,
  Languages,
  LineChart,
  PlayCircle,
  Search,
  Star,
  X,
  Youtube,
} from "lucide-react";
import { CourseCard } from "../components/CourseCard";
import { KarnatakaMap } from "../components/KarnatakaMap";
import { SpotlightCard } from "../components/MotionPrimitives";
import { useIsTranslated } from "../lib/useIsTranslated";
import { EmptyState } from "../components/EmptyState";
import { YOUTUBE_CHANNEL } from "../lib/socials";
import { courses, findLesson, getVideos } from "../lib/catalog";
import { blogPosts, formatDate } from "../lib/blog";
import { REPO_URL } from "../lib/github";
import { useProgressStore } from "../store/progress";
import { Difficulty } from "../types";
import { cn } from "../lib/cn";

type Filter = "all" | Difficulty | "starred" | "progress";

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "Beginner", label: "Beginner" },
  { value: "Intermediate", label: "Intermediate" },
  { value: "Advanced", label: "Advanced" },
  { value: "progress", label: "In progress" },
  { value: "starred", label: "Starred" },
];

export function HomePage() {

  return (
    <>
      <Hero />
      <section id="courses" className="container-page scroll-mt-20 pt-8 sm:pt-12">
        <CourseCatalog />
      </section>
      <Features />
      <Community />
    </>
  );
}

const heroContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.04 },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 280, damping: 24 },
  },
};

function Hero() {
  const translated = useIsTranslated();
  const lastWatched = useProgressStore((s) => s.lastWatched);
  const resume = lastWatched && findLesson(lastWatched.videoId);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const mapY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const mapScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 24]);

  return (
    <section ref={heroRef} className="relative overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
      <div className="pointer-events-none absolute -top-48 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-primary/[0.14] blur-[130px] lg:left-[72%]" />
      <div className="pointer-events-none absolute bottom-0 right-[10%] hidden h-72 w-72 rounded-full bg-secondary/[0.16] blur-[110px] lg:block" />

      <div className="container-page relative grid items-center gap-10 pb-16 pt-10 sm:pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8 lg:pb-24 lg:pt-16">
        <motion.div
          variants={heroContainer}
          initial="hidden"
          animate="visible"
          style={{ y: copyY }}
          className="text-center lg:text-left"
        >
          <motion.span
            variants={heroItem}
            className="glass-panel inline-flex h-9 items-center gap-2.5 rounded-full pl-2 pr-4"
          >
            <span className="flex h-5 w-5 overflow-hidden rounded-full ring-1 ring-white/20" aria-hidden="true">
              <span className="h-full w-1/2 bg-primary" />
              <span className="h-full w-1/2 bg-secondary" />
            </span>
            <span className="kn-line notranslate font-kannada text-[13px] font-semibold text-primary" translate="no">
              ನಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ತಂತ್ರಜ್ಞಾನ
            </span>
          </motion.span>
          <motion.h1
            variants={heroItem}
            className="hero-title mt-6 text-[2.6rem] font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]"
          >
            {/* Google Translate mangles the <br>, so the Kannada page gets a hand-written title. */}
            {translated ? (
              <span className="hero-title-kn notranslate" translate="no">
                <span className="block">ಕನ್ನಡದಲ್ಲಿ ಎಂಜಿನಿಯರಿಂಗ್</span>
                <span className="text-gradient-gold -mb-[0.6em] mt-[0.04em] block text-[1.3em] leading-[1.1]">ಕಲಿಯಿರಿ</span>
              </span>
            ) : (
              <>
                Learn engineering
                <br />
                in <span className="text-gradient-gold">Kannada.</span>
              </>
            )}
          </motion.h1>
          <motion.p
            variants={heroItem}
            className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-muted lg:mx-0"
          >
            Quality technical education in Kannada, accessible to everyone. Start your learning
            journey today with carefully curated courses, notes and practice.
          </motion.p>

          <motion.div
            variants={heroItem}
            className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start"
          >
            {resume ? (
              <Link to={`/course/${resume.course.id}#lesson-${resume.video.id}`} className="btn-primary group px-6 py-3.5 text-[15px]">
                <PlayCircle className="h-5 w-5 transition-transform duration-200 group-hover:scale-110" /> Continue learning
              </Link>
            ) : (
              <a href="#courses" className="btn-primary group px-6 py-3.5 text-[15px]">
                Explore courses <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            )}
            <a href={YOUTUBE_CHANNEL} target="_blank" rel="noopener noreferrer" className="btn-secondary group px-6 py-3.5 text-[15px]">
              <Youtube className="h-5 w-5 text-red-500 transition-transform duration-200 group-hover:scale-110" /> YouTube channel
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 24, delay: 0.16 }}
          style={{ y: mapY, scale: mapScale }}
          className="relative mx-auto w-full max-w-[240px] sm:max-w-[290px] lg:max-w-[310px]"
        >
          <KarnatakaMap className="aspect-[400/621] w-full" />
        </motion.div>
      </div>
    </section>
  );
}

function CourseCatalog() {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const filter = (params.get("level") as Filter) || "all";
  const starredCourses = useProgressStore((s) => s.starredCourses);
  const completed = useProgressStore((s) => s.completedVideos);

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (!value || value === "all") next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  const results = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    return courses.filter((c) => {
      const lessons = getVideos(c.id);
      const haystack = `${c.title} ${c.description} ${lessons.map((v) => v.title).join(" ")}`.toLowerCase();
      if (!terms.every((t) => haystack.includes(t))) return false;
      if (filter === "starred") return starredCourses.includes(c.id);
      if (filter === "progress") {
        const done = lessons.filter((v) => completed.includes(v.id)).length;
        return done > 0 && done < lessons.length;
      }
      if (filter !== "all") return c.difficulty === filter;
      return true;
    });
  }, [query, filter, starredCourses, completed]);

  return (
    <>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="eyebrow">Courses</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">Available courses</h2>
          <p className="mt-2 text-neutral-400">Structured playlists with notes, practice and progress tracking.</p>
        </div>
        <label className="relative block w-full lg:w-80">
          <span className="sr-only">Search courses</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
          <input
            type="search"
            value={query}
            onChange={(e) => update("q", e.target.value)}
            placeholder="Search courses or topics…"
            className="h-11 w-full rounded-xl border border-white/10 bg-white/[0.04] pl-10 pr-10 text-sm text-white placeholder:text-neutral-500 transition focus:border-primary/50 focus:bg-white/[0.06] focus:outline-none focus:ring-4 focus:ring-primary/10 [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              onClick={() => update("q", "")}
              className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-neutral-500 hover:bg-white/10 hover:text-white"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </label>
      </div>

      <div className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Filter courses">
        {FILTERS.map((f) => {
          const active = filter === f.value;
          return (
            <motion.button
              key={f.value}
              role="tab"
              aria-selected={active}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              onClick={() => update("level", f.value)}
              className={cn(
                "relative inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-semibold transition",
                active
                  ? "border-primary/40 text-white"
                  : "border-white/[0.08] bg-[#0F111A]/75 text-ink-muted hover:border-primary/30 hover:text-white"
              )}
            >
              {active && (
                <motion.span
                  layoutId="course-filter-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/90 to-secondary/90 shadow-glow"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                {f.value === "starred" && <Star className="h-3.5 w-3.5" fill={active ? "currentColor" : "none"} />}
                {f.label}
              </span>
            </motion.button>
          );
        })}
      </div>

      {results.length ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((course, i) => (
            <CourseCard key={course.id} course={course} index={i} />
          ))}
        </div>
      ) : (
        <div className="mt-8">
          <EmptyState
            icon={filter === "starred" ? Star : Search}
            title={filter === "starred" && !query ? "No starred courses yet" : "No courses found"}
            action={
              <button className="btn-secondary" onClick={() => setParams({}, { replace: true, preventScrollReset: true })}>
                Clear filters
              </button>
            }
          >
            {filter === "starred" && !query
              ? "Tap the star on any course to keep it handy here."
              : "Try a different keyword, or ask for a new course on YouTube!"}
          </EmptyState>
        </div>
      )}
    </>
  );
}

const FEATURES = [
  { icon: Languages, title: "Taught in Kannada", body: "Concepts explained in the language you think in, so nothing gets lost in translation." },
  { icon: LineChart, title: "Track your progress", body: "Mark lessons done, save favourites and resume right where you stopped." },
  { icon: FileText, title: "Notes & practice", body: "Read lesson notes right here and sharpen your skills with practice problems." },
  { icon: BookOpen, title: "Structured paths", body: "Go from zero to confident with carefully ordered lessons for every topic." },
];

function Features() {
  return (
    <section className="container-page pt-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow">Why learn here</p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Built for Kannada-speaking engineers
        </h2>
      </div>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map(({ icon: Icon, title, body }, i) => (
          <SpotlightCard key={title} delay={i * 0.08} className="p-6">
            <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/30 transition duration-300 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-primary group-hover:to-secondary group-hover:text-white group-hover:shadow-glow">
              <Icon className="h-5 w-5 transition-transform duration-300 group-hover:rotate-6" />
            </span>
            <h3 className="relative z-10 mt-5 font-bold text-white">{title}</h3>
            <p className="relative z-10 mt-2 text-sm leading-relaxed text-ink-muted">{body}</p>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}

function Community() {
  const latest = blogPosts[0];
  return (
    <section className="container-page grid gap-4 pt-6 lg:grid-cols-2">
      <SpotlightCard className="p-8">
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/15 blur-3xl" />
        <Github className="relative z-10 h-8 w-8 text-white transition-transform duration-300 group-hover:scale-110" />
        <h3 className="relative z-10 mt-5 text-2xl font-extrabold text-white">This site is open source</h3>
        <p className="relative z-10 mt-2 max-w-md text-ink-muted">
          Add a course, fix a bug or write a blog, and climb the contributor leaderboard.
        </p>
        <div className="relative z-10 mt-6 flex flex-wrap gap-3">
          <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <Github className="h-4 w-4" /> Contribute
          </a>
          <Link to="/leaderboard" className="btn-secondary">
            View leaderboard
          </Link>
        </div>
      </SpotlightCard>
      {latest && (
        <Link to={`/blogs/${latest.slug}`} className="card card-hover group relative flex flex-col overflow-hidden p-8">
          <p className="eyebrow">Latest from the blog</p>
          <h3 className="mt-4 text-2xl font-extrabold leading-snug text-white transition group-hover:text-primary">
            {latest.metadata.title}
          </h3>
          <p className="mt-3 line-clamp-2 text-neutral-400">{latest.metadata.description}</p>
          <p className="mt-auto flex items-center justify-between pt-6 text-sm text-neutral-500">
            <span>
              {latest.metadata.author} · {formatDate(latest.metadata.date)}
            </span>
            <ArrowRight className="h-5 w-5 text-primary transition group-hover:translate-x-1" />
          </p>
        </Link>
      )}
    </section>
  );
}
