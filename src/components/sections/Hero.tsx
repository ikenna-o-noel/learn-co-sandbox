export function Hero() {
  return (
    <section className="container mx-auto px-6 py-20 text-center md:py-32">
      <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl lg:text-7xl">
        Build AI Agents
        <br />
        <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
          At Enterprise Scale
        </span>
      </h1>

      <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-400 md:text-xl">
        Deploy production-ready AI agents with enterprise-grade security,
        flexibility, and seamless integration with your existing tools.
      </p>

      <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
        <button className="rounded-lg bg-purple-600 px-8 py-3 text-lg font-semibold text-white transition-colors hover:bg-purple-700">
          Start Building Free
        </button>
        <button className="rounded-lg border border-gray-700 px-8 py-3 text-lg font-semibold transition-colors hover:border-purple-500 hover:text-purple-400">
          Watch Demo
        </button>
      </div>
    </section>
  );
}
