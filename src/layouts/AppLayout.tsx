
import { Outlet } from "react-router-dom";
import { ShieldCheck, ExternalLink } from "lucide-react";
import Sidebar from "../components/Sidebar";

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Sidebar />

      <div className="md:pl-64">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-5 backdrop-blur sm:px-8">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <ShieldCheck size={18} className="text-emerald-700" />
            ShipGuard AI

            <span className="text-slate-300">/</span>

            <span className="font-medium text-slate-800">
              Workspace
            </span>
          </div>

          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 text-sm text-slate-500 hover:text-slate-900 sm:flex"
          >
            GitHub <ExternalLink size={14} />
          </a>
        </header>

        <main className="mx-auto max-w-[1600px] p-5 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
