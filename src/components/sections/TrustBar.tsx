export function TrustBar() {
  const companies = ["Acme Corp", "TechGiant", "InnovateCo", "FutureTech", "GlobalSoft"];

  return (
    <section className="border-y border-gray-800 bg-gray-950 py-12">
      <div className="container mx-auto px-6">
        <p className="mb-8 text-center text-sm uppercase tracking-wide text-gray-500">
          Trusted by leading enterprises
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {companies.map((company) => (
            <div
              key={company}
              className="text-xl font-semibold text-gray-600 transition-colors hover:text-gray-400"
            >
              {company}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
