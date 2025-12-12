export function LLMFlexibility() {
  const providers = [
    { name: "OpenAI", models: ["GPT-4", "GPT-3.5"] },
    { name: "Anthropic", models: ["Claude 3", "Claude 2"] },
    { name: "Google", models: ["Gemini Pro", "PaLM"] },
    { name: "Open Source", models: ["Llama 2", "Mistral", "Falcon"] },
  ];

  return (
    <section className="container mx-auto px-6 py-20">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="mb-6 text-3xl font-bold md:text-5xl">
          Any LLM, One Platform
        </h2>
        <p className="mb-12 text-lg text-gray-400">
          Switch between models effortlessly. Compare performance, optimize costs,
          and avoid vendor lock-in.
        </p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {providers.map((provider) => (
            <div
              key={provider.name}
              className="rounded-lg border border-gray-700 bg-gray-800/30 p-6"
            >
              <h3 className="mb-4 text-xl font-semibold">{provider.name}</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                {provider.models.map((model) => (
                  <li key={model}>✓ {model}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-lg border border-purple-900/50 bg-purple-950/20 p-6">
          <p className="text-lg">
            <strong className="text-purple-400">Smart Routing:</strong> Automatically
            route requests to the best model based on cost, latency, and quality requirements.
          </p>
        </div>
      </div>
    </section>
  );
}
