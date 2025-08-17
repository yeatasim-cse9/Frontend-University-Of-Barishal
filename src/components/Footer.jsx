import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-100 bg-gray-50">
      <div className="container-gutter py-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <h3 className="font-bold">University of Barishal</h3>
          <p className="text-sm text-gray-600 mt-2">
            Computer Science & Engineering Department
          </p>
          <p className="text-sm text-gray-600 mt-1">
            Kornokathi, Barishal, Bangladesh
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link className="hover:underline" to="/admissions">
                Admissions
              </Link>
            </li>
            <li>
              <Link className="hover:underline" to="/calendar">
                Academic Calendar
              </Link>
            </li>
            <li>
              <Link className="hover:underline" to="/news">
                News & Notices
              </Link>
            </li>
            <li>
              <Link className="hover:underline" to="/contact">
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Programs</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link className="hover:underline" to="/academics">
                B.Sc. in CSE
              </Link>
            </li>
            <li>
              <Link className="hover:underline" to="/academics">
                M.Sc. in CSE
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Contact</h4>
          <p className="text-sm text-gray-600">
            Chairman: Dr. Rahat Hossain Faisal
          </p>
          <p className="text-sm text-gray-600">
            Phone:{" "}
            <a href="tel:+8801733977761" className="hover:underline">
              +8801733977761
            </a>
          </p>
          <p className="text-sm text-gray-600">
            Email:{" "}
            <a href="mailto:rhfaisal@bu.ac.bd" className="hover:underline">
              rhfaisal@bu.ac.bd
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-gray-200 py-4 text-center text-xs text-gray-500">
        © <span>{new Date().getFullYear()}</span> University of Barishal — CSE
        Department. All rights reserved.
      </div>
    </footer>
  );
}
