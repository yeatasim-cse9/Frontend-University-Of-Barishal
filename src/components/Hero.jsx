import { Link } from "react-router-dom";
import { DEPT } from "../data/department";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Layered background: subtle mesh + radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(1200px 400px at 80% 20%, rgba(20,184,166,0.12), transparent 60%), radial-gradient(800px 300px at 20% 10%, rgba(14,164,122,0.10), transparent 60%), linear-gradient(180deg, rgba(231,255,247,0.65), rgba(255,255,255,0.9))",
        }}
      />
      <div className="container-gutter py-14 sm:py-20 relative">
        <div className="max-w-3xl">
          <span className="badge mb-4">{DEPT.university} — Dept. of CSE</span>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.05] text-gradient">
            {DEPT.name}
          </h1>
          <p className="mt-4 text-lg text-gray-700">{DEPT.welcome}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/admissions" className="btn-primary">
              Explore Admissions
            </Link>
            <Link to="/about" className="btn-ghost">
              About the Department
            </Link>
            <Link to="/news" className="btn-accent">
              Latest News
            </Link>
          </div>

          {/* Quick hero stats */}
          <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4 max-w-xl">
            {[
              { k: "Established", v: "2014" },
              { k: "UG Seats", v: "50/yr" },
              { k: "Programs", v: "B.Sc., M.Sc." },
            ].map((s) => (
              <div key={s.k} className="card px-4 py-3">
                <div className="text-xs uppercase tracking-wide text-gray-500">
                  {s.k}
                </div>
                <div className="text-lg font-bold text-ub-dark">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
