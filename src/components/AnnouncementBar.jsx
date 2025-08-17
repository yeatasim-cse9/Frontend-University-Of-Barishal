import { Link } from "react-router-dom";

export default function AnnouncementBar() {
  return (
    <section className="relative">
      <div className="container-gutter">
        <div className="gradient-border">
          <div className="rounded-[--radius-2xl] bg-white/70 backdrop-blur-md px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3 text-ub-dark">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ub-light">
                🎓
              </span>
              <p className="font-semibold">Admissions Open</p>
              <p className="text-gray-600 text-sm hidden sm:block">
                Apply for the upcoming session — limited seats.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Link to="/admissions" className="btn-primary">
                Apply Now
              </Link>
              <Link to="/calendar" className="btn-ghost">
                Academic Calendar
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
