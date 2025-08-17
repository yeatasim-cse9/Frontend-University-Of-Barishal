import { DEPT } from "../data/department";

const icons = {
  Established: (
    <svg
      className="h-5 w-5 text-ub-green"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M6 2h12v3H6zM4 7h16v15H4zM8 11h8v2H8z" />
    </svg>
  ),
  "Degree Programs": (
    <svg
      className="h-5 w-5 text-ub-green"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 3l9 5-9 5-9-5 9-5zm0 8l6.16-3.42L12 4.17 5.84 7.58 12 11zM3 14l9 5 9-5v2l-9 5-9-5v-2z" />
    </svg>
  ),
  "Undergraduate Seats": (
    <svg
      className="h-5 w-5 text-ub-green"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 12a5 5 0 100-10 5 5 0 000 10zm-9 9c0-4 4-7 9-7s9 3 9 7v1H3v-1z" />
    </svg>
  ),
  "Campus Area": (
    <svg
      className="h-5 w-5 text-ub-green"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M4 4h16v12H4zM2 18h20v2H2z" />
    </svg>
  ),
  Medium: (
    <svg
      className="h-5 w-5 text-ub-green"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M3 4h18v2H3zm0 7h18v2H3zm0 7h18v2H3z" />
    </svg>
  ),
};

export default function Stats() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {DEPT.facts.map((f) => (
        <div key={f.label} className="card p-5">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-gray-600">
            {icons[f.label] || (
              <span
                className="h-5 w-5 inline-block rounded bg-ub-light"
                aria-hidden="true"
              />
            )}
            {f.label}
          </div>
          <div className="mt-1 text-2xl font-extrabold text-ub-dark">
            {f.value}
          </div>
        </div>
      ))}
    </div>
  );
}
