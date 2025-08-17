import { BrowserRouter, Routes, Route } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import Home from "./pages/Home";
import ComingSoon from "./pages/ComingSoon";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<Home />} />
          {/* Placeholders for future pages so links work now */}
          <Route
            path="about"
            element={<ComingSoon title="About the Department" />}
          />
          <Route path="academics" element={<ComingSoon title="Academics" />} />
          <Route
            path="faculty"
            element={<ComingSoon title="Faculty & Staff" />}
          />
          <Route
            path="research"
            element={<ComingSoon title="Research & Development" />}
          />
          <Route path="admission" element={<ComingSoon title="Admission" />} />
          <Route
            path="admissions"
            element={<ComingSoon title="Admissions" />}
          />
          <Route
            path="calendar"
            element={<ComingSoon title="Academic Calendar" />}
          />
          <Route path="news" element={<ComingSoon title="News & Notices" />} />
          <Route path="contact" element={<ComingSoon title="Contact" />} />
          <Route path="*" element={<ComingSoon title="Page Not Found" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
