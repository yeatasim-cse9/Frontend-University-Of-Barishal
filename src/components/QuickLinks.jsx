import { Link } from "react-router-dom";
import { DEPT } from "../data/department";

export default function QuickLinks() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {DEPT.quickLinks.map((q) => (
        <Link
          key={q.to}
          to={q.to}
          className="group gradient-border block rounded-[--radius-2xl] focus-ring"
        >
          <div className="rounded-[--radius-2xl] bg-white p-5 transition shadow-[--shadow-soft] group-hover:shadow-[--shadow-card]">
            <div className="text-sm text-gray-500">Quick Link</div>
            <div className="mt-1 font-semibold text-ub-dark group-hover:text-ub-green transition">
              {q.label}
            </div>
            <div className="mt-3 text-[13px] text-gray-500 opacity-0 group-hover:opacity-100 transition">
              Explore {q.label.toLowerCase()} &rarr;
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
