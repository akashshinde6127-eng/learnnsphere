import { Link } from "react-router";
import { Search, BookOpen, MessageCircle, Trophy, User } from "lucide-react";
import { useState, useEffect } from "react";
import { SearchModal } from "./SearchModal";
import { getStats, getUsername } from "../utils/progressTracking";

export function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [stats, setStats] = useState({ totalPoints: 0, rank: 0 });
  const username = getUsername();

  useEffect(() => {
    setStats(getStats());
  }, []);

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center transform group-hover:scale-110 transition-transform">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                LearnSphere
              </span>
            </Link>

            <div className="flex items-center space-x-6">
              <Link to="/" className="text-slate-700 hover:text-indigo-600 transition-colors hidden md:block">
                Home
              </Link>
              <Link
                to="/leaderboard"
                className="flex items-center space-x-2 text-slate-700 hover:text-indigo-600 transition-colors"
              >
                <Trophy className="w-5 h-5" />
                <span className="hidden sm:inline">Leaderboard</span>
              </Link>
              <button
                onClick={() => setSearchOpen(true)}
                className="flex items-center space-x-2 text-slate-700 hover:text-indigo-600 transition-colors"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
                <span className="hidden sm:inline">Search</span>
              </button>
              <div className="hidden lg:flex items-center gap-2 px-3 py-2 bg-indigo-50 rounded-lg">
                <User className="w-4 h-4 text-indigo-600" />
                <div className="text-sm">
                  <div className="text-indigo-900">{username}</div>
                  <div className="text-indigo-600">{stats.totalPoints} pts</div>
                </div>
              </div>
              <a
                href="#chatbot"
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-shadow"
              >
                <MessageCircle className="w-5 h-5" />
                <span className="hidden sm:inline">AI Tutor</span>
              </a>
            </div>
          </div>
        </div>
      </nav>
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
