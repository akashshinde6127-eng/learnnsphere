import { Outlet } from "react-router";
import { Navbar } from "./Navbar";
import { FloatingChatbot } from "./FloatingChatbot";

export function Root() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <FloatingChatbot />
    </div>
  );
}
