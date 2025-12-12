export function ProductOverview() {
  return (
    <section id="product" className="container mx-auto px-6 py-20">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="mb-6 text-3xl font-bold md:text-5xl">
          Everything You Need to Build AI Agents
        </h2>
        <p className="mb-12 text-lg text-gray-400">
          A comprehensive platform designed for enterprise AI development with
          security, scalability, and flexibility at its core.
        </p>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="rounded-lg border border-gray-800 bg-gray-950 p-6">
            <div className="mb-4 text-4xl">🚀</div>
            <h3 className="mb-2 text-xl font-semibold">Fast Deployment</h3>
            <p className="text-gray-400">
              Deploy AI agents in minutes, not months. Streamlined workflows for rapid iteration.
            </p>
          </div>

          <div className="rounded-lg border border-gray-800 bg-gray-950 p-6">
            <div className="mb-4 text-4xl">🔒</div>
            <h3 className="mb-2 text-xl font-semibold">Enterprise Security</h3>
            <p className="text-gray-400">
              SOC 2 compliant with end-to-end encryption and enterprise-grade access controls.
            </p>
          </div>

          <div className="rounded-lg border border-gray-800 bg-gray-950 p-6">
            <div className="mb-4 text-4xl">⚡</div>
            <h3 className="mb-2 text-xl font-semibold">Scalable Infrastructure</h3>
            <p className="text-gray-400">
              Handle millions of requests with auto-scaling infrastructure and global edge deployment.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
