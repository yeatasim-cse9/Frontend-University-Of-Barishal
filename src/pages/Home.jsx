import Section from "../components/Section";
import Hero from "../components/Hero";
import QuickLinks from "../components/QuickLinks";
import Stats from "../components/Stats";
import AnnouncementBar from "../components/AnnouncementBar";
import { DEPT } from "../data/department";

export default function Home() {
  return (
    <>
      <Hero />

      {/* High-visibility announcement */}
      <div className="mt-2">
        <AnnouncementBar />
      </div>

      <Section id="quick-links" title="Jump right in" eyebrow="Start here">
        <QuickLinks />
      </Section>

      <Section id="welcome" title="Welcome from the Chairman" eyebrow="Message">
        <div className="card p-6">
          <p className="text-gray-700 leading-relaxed">{DEPT.welcome}</p>
          <div className="mt-4 text-sm text-gray-600">
            — {DEPT.contacts.chair.name}, {DEPT.contacts.chair.title}
          </div>
        </div>
      </Section>

      <Section id="facts" title="Department at a glance" eyebrow="Key Facts">
        <Stats />
      </Section>

      <Section id="contact" title="Get in touch" eyebrow="Contact">
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="card p-6">
            <h3 className="font-semibold text-ub-dark">Chairman</h3>
            <p className="text-gray-700 mt-1">{DEPT.contacts.chair.name}</p>
            <p className="text-gray-600 text-sm">{DEPT.contacts.chair.title}</p>
            <div className="mt-3 space-y-1 text-sm text-gray-700">
              <p>
                Phone:{" "}
                <a
                  className="hover:underline focus-ring"
                  href={`tel:${DEPT.contacts.chair.phone}`}
                >
                  {DEPT.contacts.chair.phone}
                </a>
              </p>
              <p>
                Email:{" "}
                <a
                  className="hover:underline focus-ring"
                  href={`mailto:${DEPT.contacts.chair.email}`}
                >
                  {DEPT.contacts.chair.email}
                </a>
              </p>
            </div>
          </div>
          <div className="card p-6">
            <h3 className="font-semibold text-ub-dark">Address</h3>
            <p className="text-gray-700 mt-1">{DEPT.contacts.address}</p>
            <a href="#map" className="btn-ghost mt-4 inline-flex">
              View on Map
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
