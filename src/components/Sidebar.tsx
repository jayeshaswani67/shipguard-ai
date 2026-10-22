
import { NavLink, useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  LayoutDashboard,
  GitBranch,
  ScanLine,
  ScanSearch,
  Settings,
  LogOut,
} from "lucide-react";

const navigation = [
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
  { label: "Repositories", to: "/repositories", icon: GitBranch },
  { label: "Scans", to: "/scans", icon: ScanLine },
  { label: "Real Scanner", to: "/scanner", icon: ScanSearch },
  { label: "Settings", to: "/settings", icon: Settings },
];

export default function Sidebar() {
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  }

  return (
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r border-slate-200 bg-white md:flex">
      {/* Brand */}
      <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-6">
        <div className="rounded-xl bg-emerald-700 p-2 text-white">
          <ShieldCheck size={23} />
        </div>

        <div>
          <p className="text-lg font-bold tracking-tight">ShipGuard</p>
          <p className="text-xs text-slate-500">
            Code security platform
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="px-4 pt-7">
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Workspace
        </p>

        <nav className="space-y-1">
          {navigation.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-emerald-50 text-emerald-800"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`
              }
            >
              <Icon size={19} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Bottom section */}
      <div className="mt-auto border-t border-slate-100 p-4">
        <div className="mb-3 rounded-xl bg-slate-50 p-3">
          <p className="text-sm font-medium text-slate-800">
            Developer workspace
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Protect your code
          </p>
        </div>

        <button
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
        >
          <LogOut size={18} />
          Sign out
        </button>
      </div>
    </aside>
  );
}
