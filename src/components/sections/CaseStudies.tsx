export function CaseStudies() {
  const caseStudies = [
    {
      company: "FinTech Corp",
      industry: "Financial Services",
      result: "Reduced customer support costs by 60%",
      quote: "Relevance AI transformed how we handle customer inquiries.",
    },
    {
      company: "HealthCare Plus",
      industry: "Healthcare",
      result: "Automated 80% of administrative tasks",
      quote: "Our staff can now focus on patient care instead of paperwork.",
    },
  ];

  return (
    <section className="container mx-auto px-6 py-20">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="mb-6 text-3xl font-bold text-gray-900 md:text-5xl">
          Customer Success Stories
        </h2>
        <p className="mb-12 text-lg text-gray-600">
          Real results from companies using Relevance AI in production.
        </p>

        <div className="grid gap-8 md:grid-cols-2">
          {caseStudies.map((study) => (
            <div
              key={study.company}
              className="rounded-lg border border-gray-200 bg-white p-8 text-left shadow-sm"
            >
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-gray-900">{study.company}</h3>
                <p className="text-sm text-gray-500">{study.industry}</p>
              </div>
              <div className="mb-4 text-xl font-semibold text-purple-600">
                {study.result}
              </div>
              <blockquote className="border-l-4 border-purple-600 pl-4 italic text-gray-700">
                "{study.quote}"
              </blockquote>
              <button className="mt-6 text-sm font-semibold text-purple-600 hover:text-purple-700">
                Read Full Story →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
