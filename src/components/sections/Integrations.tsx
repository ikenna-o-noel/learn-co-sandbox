export function Integrations() {
  const integrations = [
    "Slack",
    "Salesforce",
    "HubSpot",
    "Zendesk",
    "Jira",
    "Google Workspace",
    "Microsoft 365",
    "Notion",
    "Airtable",
    "Stripe",
    "Shopify",
    "PostgreSQL",
  ];

  return (
    <section className="container mx-auto px-6 py-20">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="mb-6 text-3xl font-bold md:text-5xl">
          Integrate With Your Existing Stack
        </h2>
        <p className="mb-12 text-lg text-gray-400">
          Connect with 100+ tools and services. Build custom integrations with our API.
        </p>

        <div className="mb-8 flex flex-wrap justify-center gap-4">
          {integrations.map((integration) => (
            <div
              key={integration}
              className="rounded-lg border border-gray-700 bg-gray-800/50 px-6 py-3 font-medium transition-colors hover:border-purple-500 hover:bg-gray-800"
            >
              {integration}
            </div>
          ))}
        </div>

        <button className="rounded-lg border border-purple-600 px-6 py-3 text-purple-400 transition-colors hover:bg-purple-600 hover:text-white">
          View All Integrations
        </button>
      </div>
    </section>
  );
}
