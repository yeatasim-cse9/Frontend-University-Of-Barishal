import { Link, NavLink } from "react-router-dom";
import Logo from "../assets/ub-logo.svg";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/academics", label: "Academics" },
  { to: "/faculty", label: "Faculty & Staff" },
  { to: "/research", label: "Research" },
  { to: "/admission", label: "Admission" },
  { to: "/news", label: "News" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[--color-stroke] bg-white/70 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60">
      <nav className="container-gutter flex items-center justify-between py-3">
        <Link to="/" className="flex items-center gap-3 focus-ring">
          <img
            src={Logo}
            alt="University of Barishal logo"
            className="h-9 w-9"
          />
          <div className="leading-tight">
            <div className="font-extrabold tracking-tight text-ub-dark">
              University of Barishal
            </div>
            <div className="text-sm text-gray-500">Dept. of CSE</div>
          </div>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-1">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                [
                  "px-3 py-2 rounded-[--radius-xl] text-sm font-medium transition focus-ring",
                  "hover:bg-[--color-soft]",
                  isActive ? "text-ub-dark bg-ub-light/70" : "text-gray-700",
                ].join(" ")
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Mobile */}
        <div className="md:hidden">
          <details className="relative">
            <summary className="list-none cursor-pointer btn-ghost">
              Menu
            </summary>
            <div className="absolute right-0 mt-2 w-60 card p-2">
              {NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    [
                      "block px-3 py-2 rounded-xl text-sm transition",
                      "hover:bg-[--color-soft]",
                      isActive
                        ? "text-ub-dark bg-ub-light/70"
                        : "text-gray-700",
                    ].join(" ")
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
}
