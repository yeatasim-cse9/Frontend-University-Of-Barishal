import { Link } from "react-router-dom";

export default function ComingSoon({ title = "Page" }) {
  return (
    <div className="container-gutter py-24 text-center">
      <h1 className="text-3xl font-extrabold tracking-tight">{title}</h1>
      <p className="mt-3 text-gray-600">
        This section will be implemented in the next steps.
      </p>
      <div className="mt-6">
        <Link to="/" className="btn-primary">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
