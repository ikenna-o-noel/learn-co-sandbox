export function Whitepapers() {
  const resources = [
    {
      title: "The Enterprise AI Playbook",
      description: "A comprehensive guide to implementing AI at scale in large organizations.",
      type: "Whitepaper",
    },
    {
      title: "AI Security Best Practices",
      description: "How to maintain security and compliance when deploying AI agents.",
      type: "Technical Report",
    },
    {
      title: "ROI of AI Automation",
      description: "Quantifying the business impact of AI-powered automation.",
      type: "Research",
    },
  ];

  return (
    <section id="resources" className="container mx-auto px-6 py-20">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="mb-6 text-3xl font-bold text-gray-900 md:text-5xl">
          Learn From Our Research
        </h2>
        <p className="mb-12 text-lg text-gray-600">
          In-depth whitepapers and reports on enterprise AI implementation.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          {resources.map((resource) => (
            <div
              key={resource.title}
              className="rounded-lg border border-gray-200 bg-gray-50 p-6 text-left transition-shadow hover:shadow-lg"
            >
              <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-purple-600">
                {resource.type}
              </div>
              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                {resource.title}
              </h3>
              <p className="mb-4 text-sm text-gray-600">{resource.description}</p>
              <button className="text-sm font-semibold text-purple-600 hover:text-purple-700">
                Download PDF →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
