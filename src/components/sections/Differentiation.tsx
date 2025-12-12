export function Differentiation() {
  return (
    <section className="bg-gradient-to-b from-background to-gray-950 py-20">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-6 text-3xl font-bold md:text-5xl">
            Why Choose Relevance AI?
          </h2>
          <p className="mb-12 text-lg text-gray-400">
            Unlike other platforms, we prioritize flexibility, security, and seamless integration.
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
          <div className="rounded-lg border border-purple-900/50 bg-purple-950/20 p-8">
            <h3 className="mb-4 text-2xl font-semibold">True Multi-LLM Support</h3>
            <p className="text-gray-300">
              Switch between OpenAI, Anthropic, Google, and open-source models without
              changing your code. Stay vendor-neutral and optimize for cost and performance.
            </p>
          </div>

          <div className="rounded-lg border border-purple-900/50 bg-purple-950/20 p-8">
            <h3 className="mb-4 text-2xl font-semibold">No Lock-In</h3>
            <p className="text-gray-300">
              Export your data, agents, and workflows anytime. We believe in giving you
              full control over your AI infrastructure.
            </p>
          </div>

          <div className="rounded-lg border border-purple-900/50 bg-purple-950/20 p-8">
            <h3 className="mb-4 text-2xl font-semibold">Enterprise-First Security</h3>
            <p className="text-gray-300">
              Built from day one with SOC 2, GDPR, and HIPAA compliance. Your data
              stays secure with role-based access and audit logs.
            </p>
          </div>

          <div className="rounded-lg border border-purple-900/50 bg-purple-950/20 p-8">
            <h3 className="mb-4 text-2xl font-semibold">Developer Experience</h3>
            <p className="text-gray-300">
              Intuitive APIs, comprehensive SDKs, and detailed documentation. Get
              started in minutes with our quickstart guides.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
