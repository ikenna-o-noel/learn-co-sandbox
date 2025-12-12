export function EnterpriseFeatures() {
  const features = [
    {
      title: "SSO & SAML",
      description: "Integrate with your existing identity providers",
    },
    {
      title: "Audit Logs",
      description: "Complete visibility into all platform activities",
    },
    {
      title: "Custom SLAs",
      description: "Guaranteed uptime and support response times",
    },
    {
      title: "Dedicated Support",
      description: "Direct access to our engineering team",
    },
    {
      title: "On-Premise Deployment",
      description: "Run Relevance AI in your own infrastructure",
    },
    {
      title: "Advanced Analytics",
      description: "Deep insights into agent performance and usage",
    },
  ];

  return (
    <section id="features" className="container mx-auto px-6 py-20">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="mb-6 text-3xl font-bold md:text-5xl">
          Enterprise-Grade Features
        </h2>
        <p className="mb-12 text-lg text-gray-400">
          Everything your organization needs for production AI deployment.
        </p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-lg border border-gray-800 bg-gray-950 p-6 text-left transition-colors hover:border-purple-700"
            >
              <h3 className="mb-2 text-lg font-semibold">{feature.title}</h3>
              <p className="text-sm text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
