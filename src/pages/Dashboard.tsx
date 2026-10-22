
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Clock3,
  GitBranch,
  LoaderCircle,
  RefreshCw,
  ScanLine,
  ShieldAlert,
  ShieldCheck,
  XCircle,
  ArrowRight,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";
import { getRepositories, getScans } from "../services/api";

type Repository = {
  id: string;
  name: string;
  url?: string;
  status?: string;
};

type Scan = {
  id: string;
  repositoryId?: string;
  repositoryName?: string;
  status?: string;
  findingsCount?: number;
  criticalCount?: number;
  highCount?: number;
  mediumCount?: number;
  lowCount?: number;
  createdAt?: string;
  completedAt?: string;
};

const severityColors: Record<string, string> = {
  Critical: "#dc2626",
  High: "#ea580c",
  Medium: "#d97706",
  Low: "#059669",
};

function getErrorMessage(err: unknown) {
  if (axios.isAxiosError(err)) {
    return String(
      err.response?.data?.message ??
        err.response?.data?.title ??
        "Unable to load dashboard data. Please check your API.",
    );
  }

  return "Unable to load dashboard data.";
}

function normalizeStatus(status?: string) {
  const value = (status ?? "unknown").toLowerCase();

  if (value.includes("fail") || value.includes("error")) return "Failed";
  if (value.includes("run") || value.includes("progress")) return "Running";
  if (value.includes("pending") || value.includes("queued")) return "Pending";

  if (
    value.includes("complete") ||
    value.includes("success") ||
    value.includes("demo")
  ) {
    return "Completed";
  }

  return "Unknown";
}

function formatDate(value?: string) {
  if (!value) return "Date unavailable";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleString([], {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function shortDate(value?: string) {
  if (!value) return "Unknown";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString([], {
    day: "numeric",
    month: "short",
  });
}

function countOf(value?: number) {
  return Number.isFinite(value) ? Math.max(0, Number(value)) : 0;
}

function StatusBadge({ status }: { status?: string }) {
  const normalized = normalizeStatus(status);

  const styles: Record<string, string> = {
    Completed: "bg-emerald-50 text-emerald-700",
    Running: "bg-blue-50 text-blue-700",
    Pending: "bg-amber-50 text-amber-700",
    Failed: "bg-red-50 text-red-700",
    Unknown: "bg-slate-100 text-slate-600",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium ${styles[normalized]}`}
    >
      {normalized === "Completed" ? (
        <CheckCircle2 size={13} />
      ) : normalized === "Running" ? (
        <LoaderCircle size={13} className="animate-spin" />
      ) : normalized === "Failed" ? (
        <XCircle size={13} />
      ) : (
        <Clock3 size={13} />
      )}
      {normalized}
    </span>
  );
}

function MetricCard({
  title,
  value,
  subtitle,
  icon,
  iconClass,
}: {
  title: string;
  value: number;
  subtitle: string;
  icon: React.ReactNode;
  iconClass: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
            {value.toLocaleString()}
          </p>
        </div>
        <div className={`rounded-2xl p-3 ${iconClass}`}>{icon}</div>
      </div>
      <p className="mt-4 text-xs leading-5 text-slate-500">{subtitle}</p>
    </div>
  );
}

export default function Dashboard() {
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [scans, setScans] = useState<Scan[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const loadDashboard = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);

    setError("");

    try {
      const [repositoryData, scanData] = await Promise.all([
        getRepositories(),
        getScans(),
      ]);

      setRepositories(repositoryData as Repository[]);
      setScans(scanData as Scan[]);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void loadDashboard();
  }, [loadDashboard]);

  const stats = useMemo(() => {
    const critical = scans.reduce(
      (sum, scan) => sum + countOf(scan.criticalCount),
      0,
    );

    const findings = scans.reduce((sum, scan) => {
      const reported = scan.findingsCount;
      const severityTotal =
        countOf(scan.criticalCount) +
        countOf(scan.highCount) +
        countOf(scan.mediumCount) +
        countOf(scan.lowCount);

      return sum + Math.max(countOf(reported), severityTotal);
    }, 0);

    const statuses = scans.map((scan) => normalizeStatus(scan.status));

    return {
      repositories: repositories.length,
      scans: scans.length,
      findings,
      critical,
      completed: statuses.filter((status) => status === "Completed").length,
      running: statuses.filter((status) => status === "Running").length,
      pending: statuses.filter((status) => status === "Pending").length,
      failed: statuses.filter((status) => status === "Failed").length,
      other: statuses.filter(
        (status) => status === "Unknown",
      ).length,
    };
  }, [repositories, scans]);

  const severityData = useMemo(() => {
    const total = (key: keyof Scan) =>
      scans.reduce((sum, scan) => sum + countOf(scan[key] as number), 0);

    return [
      { name: "Critical", value: total("criticalCount") },
      { name: "High", value: total("highCount") },
      { name: "Medium", value: total("mediumCount") },
      { name: "Low", value: total("lowCount") },
    ];
  }, [scans]);

  const trendData = useMemo(() => {
    return [...scans]
      .sort((a, b) => {
        const dateA = new Date(a.createdAt ?? 0).getTime();
        const dateB = new Date(b.createdAt ?? 0).getTime();
        return dateA - dateB;
      })
      .slice(-7)
      .map((scan, index) => {
        const severityTotal =
          countOf(scan.criticalCount) +
          countOf(scan.highCount) +
          countOf(scan.mediumCount) +
          countOf(scan.lowCount);

        return {
          name: shortDate(scan.createdAt) === "Unknown"
            ? `Scan ${index + 1}`
            : shortDate(scan.createdAt),
          findings: Math.max(countOf(scan.findingsCount), severityTotal),
          critical: countOf(scan.criticalCount),
        };
      });
  }, [scans]);

  const recentScans = useMemo(() => {
    return [...scans]
      .sort((a, b) => {
        const dateA = new Date(a.createdAt ?? 0).getTime();
        const dateB = new Date(b.createdAt ?? 0).getTime();
        return dateB - dateA;
      })
      .slice(0, 5);
  }, [scans]);

  if (loading) {
    return (
      <div className="flex min-h-72 items-center justify-center bg-slate-50">
        <LoaderCircle
          size={24}
          className="mr-3 animate-spin text-emerald-700"
        />
        <span className="text-sm text-slate-500">
          Loading security dashboard...
        </span>
      </div>
    );
  }

  return (
    <div className="min-h-full bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-[1600px] space-y-7 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        {/* Page heading */}
        <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-emerald-700">
              Security overview
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
              Dashboard
            </h1>
            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              Monitor your connected repositories and security scans.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void loadDashboard(true)}
            disabled={refreshing}
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-60 sm:self-center"
          >
            <RefreshCw
              size={17}
              className={refreshing ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </header>

        {error && (
          <div
            role="alert"
            className="flex flex-col justify-between gap-4 rounded-xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center"
          >
            <div className="flex items-start gap-3 text-sm text-red-700">
              <AlertCircle size={19} className="mt-0.5 shrink-0" />
              <p>{error}</p>
            </div>
            <button
              type="button"
              onClick={() => void loadDashboard(true)}
              disabled={refreshing}
              className="rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-50"
            >
              Try again
            </button>
          </div>
        )}

        {/* KPI cards */}
        <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard
            title="Repositories"
            value={stats.repositories}
            subtitle="Repositories returned by your API"
            icon={<GitBranch size={23} />}
            iconClass="bg-emerald-50 text-emerald-700"
          />
          <MetricCard
            title="Total scans"
            value={stats.scans}
            subtitle="Scan records available"
            icon={<ScanLine size={23} />}
            iconClass="bg-emerald-50 text-emerald-700"
          />
          <MetricCard
            title="Findings"
            value={stats.findings}
            subtitle="Reported by scan records"
            icon={<AlertTriangle size={23} />}
            iconClass="bg-amber-50 text-amber-700"
          />
          <MetricCard
            title="Critical findings"
            value={stats.critical}
            subtitle="Critical counts reported by scans"
            icon={<ShieldCheck size={23} />}
            iconClass="bg-red-50 text-red-600"
          />
        </section>

        {/* Charts row */}
        <section className="grid gap-6 xl:grid-cols-3">
          {/* Trend chart */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 xl:col-span-2">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-semibold text-slate-950">
                  Security findings trend
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Findings reported by your latest seven scans
                </p>
              </div>
              <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-700">
                <Activity size={20} />
              </div>
            </div>

            <div className="mt-6 h-64 w-full">
              {trendData.length ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={trendData}
                    margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient
                        id="findingGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#059669"
                          stopOpacity={0.2}
                        />
                        <stop
                          offset="95%"
                          stopColor="#059669"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      stroke="#e2e8f0"
                      strokeDasharray="4 4"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="name"
                      tick={{ fill: "#64748b", fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      allowDecimals={false}
                      tick={{ fill: "#64748b", fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        borderRadius: 12,
                        border: "1px solid #e2e8f0",
                        fontSize: 12,
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="findings"
                      name="Findings"
                      stroke="#059669"
                      strokeWidth={2.5}
                      fill="url(#findingGradient)"
                      activeDot={{ r: 5 }}
                    />
                    <Area
                      type="monotone"
                      dataKey="critical"
                      name="Critical"
                      stroke="#dc2626"
                      strokeWidth={2}
                      fill="transparent"
                      activeDot={{ r: 4 }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <EmptyChart text="Run a scan to start building your findings trend." />
              )}
            </div>
          </div>

          {/* Severity donut */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div>
              <h2 className="font-semibold text-slate-950">
                Severity distribution
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Breakdown of reported severity counts
              </p>
            </div>

            <div className="relative mt-3 h-56">
              {severityData.some((item) => item.value > 0) ? (
                <>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={severityData}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={62}
                        outerRadius={88}
                        paddingAngle={3}
                        stroke="none"
                      >
                        {severityData.map((entry) => (
                          <Cell
                            key={entry.name}
                            fill={severityColors[entry.name]}
                          />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          borderRadius: 12,
                          border: "1px solid #e2e8f0",
                          fontSize: 12,
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-semibold text-slate-950">
                      {severityData.reduce(
                        (sum, item) => sum + item.value,
                        0,
                      )}
                    </span>
                    <span className="mt-1 text-xs text-slate-500">
                      Findings
                    </span>
                  </div>
                </>
              ) : (
                <EmptyChart text="No severity counts have been reported yet." />
              )}
            </div>

            <div className="mt-2 space-y-3">
              {severityData.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: severityColors[item.name] }}
                    />
                    <span className="text-sm text-slate-600">
                      {item.name}
                    </span>
                  </div>
                  <span className="text-sm font-semibold text-slate-900">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom row */}
        <section className="grid items-stretch gap-6 xl:grid-cols-3">
          {/* Recent scans */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm xl:col-span-2">
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 p-5 sm:p-6">
              <div>
                <h2 className="font-semibold text-slate-950">Recent scans</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Your latest scan activity
                </p>
              </div>
              <Link
                to="/scans"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 hover:text-emerald-800"
              >
                View all <ArrowRight size={15} />
              </Link>
            </div>

            {recentScans.length ? (
              <div className="divide-y divide-slate-100">
                {recentScans.map((scan, index) => (
                  <div
                    key={scan.id || `${scan.createdAt}-${index}`}
                    className="flex flex-col justify-between gap-3 p-5 transition hover:bg-slate-50/70 sm:flex-row sm:items-center sm:px-6"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="rounded-xl bg-slate-100 p-3 text-slate-600">
                        <GitBranch size={19} />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-medium text-slate-900">
                          {scan.repositoryName || "Repository scan"}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {formatDate(scan.createdAt)}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pl-12 sm:pl-0">
                      <StatusBadge status={scan.status} />
                      {scan.id && (
                        <Link
                          to={`/scans/${scan.id}`}
                          aria-label={`View scan details for ${scan.repositoryName || "repository"}`}
                          className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
                        >
                          <ArrowRight size={16} />
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="px-6 py-14 text-center">
                <ScanLine className="mx-auto text-slate-300" size={30} />
                <p className="mt-3 font-medium text-slate-800">
                  No scans yet
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Connect a repository and start your first scan.
                </p>
                <Link
                  to="/repositories"
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
                >
                  Manage repositories <ArrowRight size={15} />
                </Link>
              </div>
            )}
          </div>

          {/* Security activity */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div>
              <h2 className="font-semibold text-slate-950">
                Security activity
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Summary from your scan records
              </p>
            </div>

            <div className="mt-6 space-y-5">
              <ActivityRow
                title="Completed scans"
                description="Scans marked successful"
                value={stats.completed}
                icon={<CheckCircle2 size={20} />}
                iconClass="bg-emerald-50 text-emerald-700"
              />
              <ActivityRow
                title="Running scans"
                description="Currently in progress"
                value={stats.running}
                icon={<LoaderCircle size={20} />}
                iconClass="bg-blue-50 text-blue-700"
              />
              <ActivityRow
                title="Pending scans"
                description="Waiting to be processed"
                value={stats.pending}
                icon={<Clock3 size={20} />}
                iconClass="bg-amber-50 text-amber-700"
              />
              <ActivityRow
                title="Failed scans"
                description="Scans that need attention"
                value={stats.failed}
                icon={<XCircle size={20} />}
                iconClass="bg-red-50 text-red-700"
              />
              {stats.other > 0 && (
                <ActivityRow
                  title="Other scan states"
                  description="Unknown or unclassified status"
                  value={stats.other}
                  icon={<AlertCircle size={20} />}
                  iconClass="bg-slate-100 text-slate-600"
                />
              )}
            </div>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <p className="text-sm text-slate-500">
                Connected repositories
              </p>
              <p className="mt-2 text-3xl font-semibold text-slate-950">
                {stats.repositories}
              </p>
              <Link
                to="/repositories"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
              >
                Manage repositories <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-xs text-slate-400">
          <span>ShipGuard AI · Security dashboard</span>
          <span className="inline-flex items-center gap-2">
            <ShieldCheck size={14} />
            Metrics from your API records
          </span>
        </footer>
      </div>
    </div>
  );
}

function EmptyChart({ text }: { text: string }) {
  return (
    <div className="flex h-full flex-col items-center justify-center px-4 text-center">
      <Activity size={27} className="text-slate-300" />
      <p className="mt-3 max-w-xs text-sm leading-6 text-slate-500">{text}</p>
    </div>
  );
}

function ActivityRow({
  title,
  description,
  value,
  icon,
  iconClass,
}: {
  title: string;
  description: string;
  value: number;
  icon: React.ReactNode;
  iconClass: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className={`rounded-xl p-3 ${iconClass}`}>{icon}</div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-slate-900">{title}</p>
        <p className="mt-0.5 text-xs leading-5 text-slate-500">
          {description}
        </p>
      </div>
      <span className="text-lg font-semibold tabular-nums text-slate-950">
        {value}
      </span>
    </div>
  );
}
