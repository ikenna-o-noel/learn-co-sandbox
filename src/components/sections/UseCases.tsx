export function UseCases() {
  const useCases = [
    {
      title: "Customer Support",
      description: "Automate support tickets and provide instant, accurate responses 24/7.",
      metrics: "90% reduction in response time",
    },
    {
      title: "Data Analysis",
      description: "Transform raw data into actionable insights with AI-powered analytics.",
      metrics: "10x faster insights",
    },
    {
      title: "Content Generation",
      description: "Create high-quality content at scale across multiple formats and languages.",
      metrics: "5x content output",
    },
    {
      title: "Process Automation",
      description: "Streamline complex workflows and eliminate repetitive manual tasks.",
      metrics: "70% time savings",
    },
  ];

  return (
    <section id="use-cases" className="container mx-auto px-6 py-20">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="mb-6 text-3xl font-bold md:text-5xl">
          Proven Use Cases Across Industries
        </h2>
        <p className="mb-12 text-lg text-gray-400">
          See how leading companies are using Relevance AI to transform their operations.
        </p>

        <div className="grid gap-8 md:grid-cols-2">
          {useCases.map((useCase) => (
            <div
              key={useCase.title}
              className="rounded-lg border border-gray-800 bg-gradient-to-br from-gray-950 to-gray-900 p-8 text-left"
            >
              <h3 className="mb-3 text-2xl font-semibold">{useCase.title}</h3>
              <p className="mb-4 text-gray-300">{useCase.description}</p>
              <div className="text-sm font-semibold text-purple-400">
                {useCase.metrics}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
