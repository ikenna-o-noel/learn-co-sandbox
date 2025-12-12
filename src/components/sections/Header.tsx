export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-800 bg-background/80 backdrop-blur-sm">
      <nav className="container mx-auto flex items-center justify-between px-6 py-4">
        <div className="text-xl font-bold">
          <span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
            Relevance AI
          </span>
        </div>

        <div className="hidden gap-8 md:flex">
          <a href="#product" className="hover:text-purple-400 transition-colors">
            Product
          </a>
          <a href="#features" className="hover:text-purple-400 transition-colors">
            Features
          </a>
          <a href="#use-cases" className="hover:text-purple-400 transition-colors">
            Use Cases
          </a>
          <a href="#resources" className="hover:text-purple-400 transition-colors">
            Resources
          </a>
        </div>

        <div className="flex gap-4">
          <button className="rounded-md px-4 py-2 text-sm transition-colors hover:text-purple-400">
            Sign In
          </button>
          <button className="rounded-md bg-purple-600 px-4 py-2 text-sm text-white transition-colors hover:bg-purple-700">
            Get Started
          </button>
        </div>
      </nav>
    </header>
  );
}
