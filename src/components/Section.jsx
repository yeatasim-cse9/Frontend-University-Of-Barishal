export default function Section({ id, title, eyebrow, children, actions }) {
  return (
    <section id={id} className="py-14 sm:py-16">
      <div className="container-gutter">
        {eyebrow && <div className="badge mb-3">{eyebrow}</div>}
        <div className="flex items-end justify-between gap-6 mb-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ub-dark">
            {title}
          </h2>
          {actions}
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}
