import { Link } from "react-router";
import { Home, Search } from "lucide-react";

export function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-8xl mb-4">🔍</div>
        <h1 className="text-4xl md:text-6xl mb-4 text-slate-800">Page Not Found</h1>
        <p className="text-xl text-slate-600 mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-shadow"
          >
            <Home className="w-5 h-5" />
            Go Home
          </Link>
          <button
            onClick={() => {
              const searchButton = document.querySelector('[aria-label="Search"]') as HTMLButtonElement;
              searchButton?.click();
            }}
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-indigo-500 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors"
          >
            <Search className="w-5 h-5" />
            Search Topics
          </button>
        </div>
      </div>
    </div>
  );
}
