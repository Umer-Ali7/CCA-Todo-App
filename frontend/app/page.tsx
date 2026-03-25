"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { HiSun, HiMoon } from "react-icons/hi";

/* ─── static data ─────────────────────────────────────────── */
const features = [
  { icon: "📋", title: "Task Management",       desc: "Create, assign, and track tasks with priorities, deadlines, and status updates — all in one beautiful view." },
  { icon: "👥", title: "Team Collaboration",     desc: "Assign tasks to team members, monitor workloads, and keep everyone on the same page." },
  { icon: "🏷️", title: "Smart Categories",       desc: "Organise tasks with colour-coded categories so you can filter and focus in one click." },
  { icon: "📊", title: "Live Dashboard",         desc: "Real-time charts and progress stats give you a clear picture of your project's health." },
  { icon: "🔔", title: "Reminders & Alerts",     desc: "Never miss a deadline — set reminders and get notified the moment a task goes overdue." },
  { icon: "📧", title: "Email Notifications",    desc: "Assignees receive a beautiful email the moment a task lands in their queue." },
];

const stats = [
  { value: "10k+", label: "Tasks completed" },
  { value: "500+", label: "Teams onboarded" },
  { value: "99.9%", label: "Uptime" },
  { value: "4.9★", label: "User rating" },
];

const steps = [
  { n: "01", title: "Create an account",   desc: "Sign up free in under 30 seconds — no credit card required." },
  { n: "02", title: "Add your team",        desc: "Invite colleagues and assign tasks with a single click." },
  { n: "03", title: "Track & ship faster",  desc: "Use the live dashboard to stay on top of everything until it's done." },
];

const testimonials = [
  { name: "Sarah K.", role: "Product Manager", avatar: "SK", color: "#6366f1", text: "TodoApp cut our sprint-planning time in half. The email notifications alone are worth it — nothing slips through any more." },
  { name: "James O.", role: "Lead Developer",  avatar: "JO", color: "#8b5cf6", text: "Clean UI, fast API, no bloat. We migrated from Jira and haven't looked back." },
  { name: "Amara N.", role: "Startup Founder", avatar: "AN", color: "#06b6d4", text: "Our remote team finally has one source of truth. The dashboard keeps us aligned across three time zones." },
];

/* ─── mock dashboard widget ───────────────────────────────── */
function DashboardPreview() {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 p-7 w-full">
      {/* header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <div className="h-4 w-32 bg-slate-200 dark:bg-slate-700 rounded-lg mb-2" />
          <div className="h-3 w-20 bg-slate-100 dark:bg-slate-700/60 rounded-lg" />
        </div>
        <span className="text-3xl font-black text-indigo-600 dark:text-indigo-400">72%</span>
      </div>
      <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2.5 mb-6">
        <div className="bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full h-2.5 w-[72%]" />
      </div>
      {/* stats */}
      <div className="grid grid-cols-4 gap-2.5 mb-5">
        {[
          { v: "24", l: "Total",  bg: "bg-indigo-50 dark:bg-indigo-900/40",  t: "text-indigo-600 dark:text-indigo-300" },
          { v: "17", l: "Done",   bg: "bg-emerald-50 dark:bg-emerald-900/40", t: "text-emerald-600 dark:text-emerald-300" },
          { v: "5",  l: "Active", bg: "bg-sky-50 dark:bg-sky-900/40",         t: "text-sky-600 dark:text-sky-300" },
          { v: "3",  l: "High",   bg: "bg-red-50 dark:bg-red-900/40",         t: "text-red-500 dark:text-red-400" },
        ].map(({ v, l, bg, t }) => (
          <div key={l} className={`rounded-2xl p-3 text-center ${bg}`}>
            <div className={`text-xl font-black ${t}`}>{v}</div>
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-0.5">{l}</div>
          </div>
        ))}
      </div>
      {/* rows */}
      <div className="space-y-2">
        {[
          { title: "Design landing page",     dot: "bg-amber-400",   status: "In Progress" },
          { title: "Write API documentation", dot: "bg-sky-400",     status: "Todo" },
          { title: "Deploy to production",    dot: "bg-emerald-400", status: "Completed" },
          { title: "Fix mobile nav bug",      dot: "bg-red-400",     status: "In Progress" },
        ].map((t) => (
          <div key={t.title} className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-700/50">
            <span className={`w-2 h-2 rounded-full ${t.dot} flex-shrink-0`} />
            <span className="flex-1 text-sm font-medium text-slate-700 dark:text-slate-200 truncate">{t.title}</span>
            <span className="text-xs text-slate-400 dark:text-slate-500 flex-shrink-0">{t.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── page ─────────────────────────────────────────────────── */
export default function LandingPage() {
  const { user, loading } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) router.replace("/dashboard");
  }, [loading, user, router]);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-white transition-colors duration-300">

      {/* ════════════════ NAV ════════════════ */}
      <nav className="sticky top-0 z-50 border-b border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl">✅</span>
            <span className="text-xl font-black tracking-tight">TodoApp</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-400">
            <a href="#features" className="hover:text-slate-900 dark:hover:text-white transition-colors">Features</a>
            <a href="#how"      className="hover:text-slate-900 dark:hover:text-white transition-colors">How it works</a>
            <a href="#reviews"  className="hover:text-slate-900 dark:hover:text-white transition-colors">Reviews</a>
          </div>

          <div className="flex items-center gap-3">
            {/* theme toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-500 dark:text-slate-400"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <HiSun className="w-5 h-5" /> : <HiMoon className="w-5 h-5" />}
            </button>
            <Link href="/signin"
              className="px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              Sign In
            </Link>
            <Link href="/signup"
              className="px-4 py-2 text-sm font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-sm shadow-indigo-500/20 transition-all hover:-translate-y-px">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* ════════════════ HERO ════════════════ */}
      <section className="relative overflow-hidden">
        {/* gradient blobs */}
        <div className="pointer-events-none absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-indigo-200/40 dark:bg-indigo-900/20 blur-3xl" />
        <div className="pointer-events-none absolute -top-20 -right-40 w-[500px] h-[500px] rounded-full bg-violet-200/40 dark:bg-violet-900/20 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 pt-20 pb-16">
          <div className="grid lg:grid-cols-2 gap-14 items-center">

            {/* left text */}
            <div>
              <div className="inline-flex items-center gap-2 bg-indigo-50 dark:bg-indigo-900/40 border border-indigo-100 dark:border-indigo-800 text-indigo-600 dark:text-indigo-300 text-xs font-bold px-4 py-1.5 rounded-full mb-8 tracking-wide uppercase">
                ✨ Simple · Powerful · Free
              </div>
              <h1 className="text-5xl xl:text-6xl font-black tracking-tight leading-[1.08] mb-6">
                Manage tasks<br/>
                the{" "}
                <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-600 bg-clip-text text-transparent">
                  smart way
                </span>
              </h1>
              <p className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed mb-10 max-w-lg">
                TodoApp helps teams stay organised, hit every deadline, and collaborate effortlessly —
                with live dashboards, email alerts, and a UI your team will actually enjoy.
              </p>

              <div className="flex flex-wrap gap-4 mb-12">
                <Link href="/signup"
                  className="px-8 py-4 text-base font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl shadow-xl shadow-indigo-500/25 transition-all hover:-translate-y-0.5">
                  Start for free →
                </Link>
                <Link href="/signin"
                  className="px-8 py-4 text-base font-semibold border-2 border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-500 rounded-2xl transition-all hover:-translate-y-0.5 bg-white/50 dark:bg-white/5">
                  Sign in
                </Link>
              </div>

              {/* trust line */}
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2.5">
                  {["#6366f1","#8b5cf6","#06b6d4","#10b981"].map((c, i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-900 flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: c }}>
                      {["A","B","C","D"][i]}
                    </div>
                  ))}
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  <strong className="text-slate-700 dark:text-slate-300">500+ teams</strong> ship faster with TodoApp
                </p>
              </div>
            </div>

            {/* right — dashboard preview */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-indigo-100 to-violet-100 dark:from-indigo-900/30 dark:to-violet-900/30 rounded-3xl blur-xl opacity-60" />
              <div className="relative">
                <DashboardPreview />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════ STATS BAND ════════════════ */}
      <section className="bg-indigo-600 dark:bg-indigo-700 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {stats.map(({ value, label }) => (
              <div key={label}>
                <div className="text-4xl font-black mb-1">{value}</div>
                <div className="text-indigo-200 text-sm font-medium">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ FEATURES ════════════════ */}
      <section id="features" className="py-24 bg-slate-50 dark:bg-slate-800/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-block bg-indigo-50 dark:bg-indigo-900/40 border border-indigo-100 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 text-xs font-bold px-4 py-1.5 rounded-full mb-4 tracking-wide uppercase">
              Features
            </div>
            <h2 className="text-3xl md:text-4xl font-black mb-4">Everything your team needs</h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto text-lg">
              A complete task management toolkit — built for speed, built for teams.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon, title, desc }) => (
              <div key={title}
                className="group bg-white dark:bg-slate-800 rounded-3xl p-7 border border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-600 hover:shadow-xl hover:-translate-y-1 transition-all duration-200">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-900/40 flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform">
                  {icon}
                </div>
                <h3 className="text-base font-bold mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ HOW IT WORKS ════════════════ */}
      <section id="how" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* text */}
            <div>
              <div className="inline-block bg-indigo-50 dark:bg-indigo-900/40 border border-indigo-100 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 text-xs font-bold px-4 py-1.5 rounded-full mb-6 tracking-wide uppercase">
                How it works
              </div>
              <h2 className="text-3xl md:text-4xl font-black mb-6">Up and running<br/>in 3 simple steps</h2>
              <div className="space-y-8">
                {steps.map(({ n, title, desc }) => (
                  <div key={n} className="flex gap-5">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white font-black text-sm flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-500/30">
                      {n}
                    </div>
                    <div>
                      <h4 className="font-bold text-base mb-1">{title}</h4>
                      <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-10">
                <Link href="/signup"
                  className="inline-flex items-center gap-2 px-8 py-4 font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl shadow-lg shadow-indigo-500/25 transition-all hover:-translate-y-0.5">
                  Get started for free →
                </Link>
              </div>
            </div>

            {/* visual — email preview */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-violet-100 to-indigo-100 dark:from-violet-900/20 dark:to-indigo-900/20 rounded-3xl blur-xl opacity-70" />
              <div className="relative bg-white dark:bg-slate-800 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
                {/* email chrome */}
                <div className="bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-5 text-white">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl">✅</span>
                    <div>
                      <p className="font-bold text-sm">TodoApp</p>
                      <p className="text-indigo-200 text-xs">Task notification</p>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold">📋 New Task Assigned</h3>
                  <p className="text-indigo-200 text-sm mt-1">Design the new landing page</p>
                </div>
                <div className="p-6">
                  <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
                    Hi <strong>Alex</strong>, a new task has been assigned to you:
                  </p>
                  <div className="bg-slate-50 dark:bg-slate-700/50 rounded-2xl p-4 mb-4 border border-slate-100 dark:border-slate-700">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-bold text-amber-600 bg-amber-50 dark:bg-amber-900/30 dark:text-amber-400 px-2 py-0.5 rounded-full border border-amber-200 dark:border-amber-800">HIGH PRIORITY</span>
                    </div>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-100">Design the new landing page</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Due: March 15, 2026</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-400 dark:text-slate-500">
                    <span>Sent via TodoApp</span>
                    <span>·</span>
                    <span>Unsubscribe</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════ TESTIMONIALS ════════════════ */}
      <section id="reviews" className="py-24 bg-slate-50 dark:bg-slate-800/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-block bg-indigo-50 dark:bg-indigo-900/40 border border-indigo-100 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 text-xs font-bold px-4 py-1.5 rounded-full mb-4 tracking-wide uppercase">
              Reviews
            </div>
            <h2 className="text-3xl md:text-4xl font-black mb-4">Loved by teams worldwide</h2>
            <p className="text-slate-500 dark:text-slate-400 text-lg">Real feedback from real users.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map(({ name, role, avatar, color, text }) => (
              <div key={name}
                className="bg-white dark:bg-slate-800 rounded-3xl p-7 border border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-600 hover:shadow-xl hover:-translate-y-1 transition-all duration-200">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">&ldquo;{text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{ backgroundColor: color }}>
                    {avatar}
                  </div>
                  <div>
                    <p className="text-sm font-bold">{name}</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500">{role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════ CTA BANNER ════════════════ */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 rounded-3xl px-8 py-16 text-center text-white">
            {/* decorative circles */}
            <div className="pointer-events-none absolute -top-16 -left-16 w-64 h-64 rounded-full bg-white/5" />
            <div className="pointer-events-none absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-white/5" />
            <div className="pointer-events-none absolute top-8 right-16 w-32 h-32 rounded-full bg-white/5" />

            <div className="relative">
              <span className="text-4xl mb-4 block">🚀</span>
              <h2 className="text-3xl md:text-5xl font-black mb-4 leading-tight">
                Ready to get organised?
              </h2>
              <p className="text-indigo-200 text-lg mb-10 max-w-xl mx-auto">
                Join thousands of teams already using TodoApp to ship faster and stress less.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/signup"
                  className="w-full sm:w-auto px-10 py-4 font-bold bg-white text-indigo-600 hover:bg-indigo-50 rounded-2xl shadow-xl transition-all hover:-translate-y-0.5 text-base">
                  Create free account →
                </Link>
                <Link href="/signin"
                  className="w-full sm:w-auto px-10 py-4 font-semibold border-2 border-white/30 hover:border-white/60 rounded-2xl transition-all hover:-translate-y-0.5 text-base">
                  Sign in
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════ FOOTER ════════════════ */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <span className="text-2xl">✅</span>
              <span className="font-black text-lg">TodoApp</span>
            </div>
            <div className="flex items-center gap-8 text-sm text-slate-500 dark:text-slate-400">
              <a href="#features" className="hover:text-slate-700 dark:hover:text-slate-200 transition-colors">Features</a>
              <a href="#how"      className="hover:text-slate-700 dark:hover:text-slate-200 transition-colors">How it works</a>
              <a href="#reviews"  className="hover:text-slate-700 dark:hover:text-slate-200 transition-colors">Reviews</a>
            </div>
            <p className="text-xs text-slate-400">
              © {new Date().getFullYear()} TodoApp · Built with Next.js + FastAPI
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
