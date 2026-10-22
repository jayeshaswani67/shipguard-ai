
import { useCallback, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock3,
  Code2,
  ExternalLink,
  FileCode2,
  Info,
  GitBranch,
  LoaderCircle,
  RefreshCw,
  ShieldCheck,
  ShieldAlert,
  XCircle,
} from "lucide-react";
import { getScan } from "../services/api";

type Finding = {
  id?: string;
  title?: string;
  ruleId?: string;
  severity?: string;
  description?: string;
  message?: string;
  filePath?: string;
  path?: string;
  lineNumber?: number;
  line?: number;
  recommendation?: string;
  remediation?: string;
};

type ScanRecord = {
  id?: string;
  _id?: string;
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
  findings?: Finding[];
};

function messageFromError(err: unknown) {
  if (axios.isAxiosError(err)) {
    return String(
      err.response?.data?.message ??
        err.response?.data?.title ??
        "The scan could not be loaded. Check the API and try again.",
    );
  }

  return "The scan could not be loaded. Please try again.";
}

function formatDate(value?: string) {
  if (!value) return "Not available";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleString();
}

function normalizeSeverity(severity?: string) {
  const value = (severity ?? "low").toLowerCase();

  if (value.includes("critical")) return "critical";
  if (value.includes("high")) return "high";
  if (value.includes("medium") || value.includes("moderate")) return "medium";
  if (value.includes("info")) return "info";

  return "low";
}

function normalizeStatus(status?: string) {
  const value = (status ?? "unknown").toLowerCase();

  if (value.includes("fail") || value.includes("error")) return "Failed";
  if (value.includes("run") || value.includes("progress")) return "Running";
  if (value.includes("pending") || value.includes("queued")) return "Pending";
  if (value.includes("complete") || value.includes("success")) return "Completed";

  return status || "Unknown";
}

function SeverityBadge({ severity }: { severity?: string }) {
  const level = normalizeSeverity(severity);

  const styles: Record<string, string> = {
    critical: "border-red-200 bg-red-50 text-red-700",
    high: "border-orange-200 bg-orange-50 text-orange-700",
    medium: "border-amber-200 bg-amber-50 text-amber-800",
    low: "border-blue-200 bg-blue-50 text-blue-700",
    info: "border-slate-200 bg-slate-50 text-slate-600",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold capitalize ${styles[level]}`}
    >
      {level}
    </span>
  );
}

function StatusBadge({ status }: { status?: string }) {
  const normalized = normalizeStatus(status);

  const styles: Record<string, string> = {
    Completed: "border-emerald-200 bg-emerald-50 text-emerald-700",
    Running: "border-blue-200 bg-blue-50 text-blue-700",
    Pending: "border-amber-200 bg-amber-50 text-amber-800",
    Failed: "border-red-200 bg-red-50 text-red-700",
    Unknown: "border-slate-200 bg-slate-50 text-slate-600",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${styles[normalized] ?? styles.Unknown}`}
    >
      {normalized === "Completed" ? (
        <CheckCircle2 size={14} />
      ) : normalized === "Failed" ? (
        <XCircle size={14} />
      ) : normalized === "Running" ? (
        <LoaderCircle size={14} className="animate-spin" />
      ) : (
        <Clock3 size={14} />
      )}
      {normalized}
    </span>
  );
}

function MetricCard({
  title,
  count,
  description,
  icon,
  iconClass,
}: {
  title: string;
  count: number;
  description: string;
  icon: ReactNode;
  iconClass: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
            {count}
          </p>
        </div>
        <div className={`rounded-2xl p-3 ${iconClass}`}>{icon}</div>
      </div>
      <p className="mt-4 text-xs leading-5 text-slate-500">{description}</p>
    </div>
  );
}

export default function ScanDetails() {
  const { id, scanId } = useParams<{ id?: string; scanId?: string }>();
  const navigate = useNavigate();

  const [scan, setScan] = useState<ScanRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [severityFilter, setSeverityFilter] = useState("all");
  const [search, setSearch] = useState("");

  const currentScanId = id || scanId;

  const loadScan = useCallback(
    async (isRefresh = false) => {
      if (!currentScanId) {
        setError(
          "The scan ID is missing from the URL. Open a scan from the Scans page or use /scans/{scanId}.",
        );
        setLoading(false);
        setRefreshing(false);
        return;
      }

      if (isRefresh) setRefreshing(true);
      else setLoading(true);

      setError("");

      try {
        const result = await getScan(currentScanId);
        setScan(result as ScanRecord);
      } catch (err) {
        setError(messageFromError(err));
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [currentScanId],
  );

  useEffect(() => {
    void loadScan();
  }, [loadScan]);

  const findings = scan?.findings ?? [];

  const filteredFindings = findings.filter((finding) => {
    const severity = normalizeSeverity(finding.severity);
    const matchesSeverity =
      severityFilter === "all" || severity === severityFilter;

    const searchable = [
      finding.title,
      finding.ruleId,
      finding.description,
      finding.message,
      finding.filePath,
      finding.path,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return matchesSeverity && searchable.includes(search.toLowerCase());
  });

  const criticalCount =
    scan?.criticalCount ??
    findings.filter((f) => normalizeSeverity(f.severity) === "critical").length;

  const highCount =
    scan?.highCount ??
    findings.filter((f) => normalizeSeverity(f.severity) === "high").length;

  const mediumCount =
    scan?.mediumCount ??
    findings.filter((f) => normalizeSeverity(f.severity) === "medium").length;

  const lowCount =
    scan?.lowCount ??
    findings.filter((f) => normalizeSeverity(f.severity) === "low").length;

  const totalFindings = scan?.findingsCount ?? findings.length;
  const normalizedStatus = normalizeStatus(scan?.status);

  if (loading) {
    return (
      <div className="flex min-h-72 items-center justify-center bg-slate-50">
        <LoaderCircle size={23} className="mr-3 animate-spin text-emerald-700" />
        <span className="text-sm text-slate-500">Loading scan details...</span>
      </div>
    );
  }

  if (error || !scan) {
    return (
      <div className="min-h-full bg-slate-50 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-5xl">
          <button
            type="button"
            onClick={() => navigate("/scans")}
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-emerald-700"
          >
            <ArrowLeft size={17} />
            Back to scans
          </button>

          <div className="rounded-2xl border border-red-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <AlertCircle size={24} />
            </div>
            <h1 className="mt-5 text-xl font-semibold text-slate-950">
              Unable to load this scan
            </h1>
            <p className="mt-2 text-sm leading-6 text-slate-500">{error}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => void loadScan(true)}
                disabled={refreshing}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:opacity-60"
              >
                <RefreshCw
                  size={16}
                  className={refreshing ? "animate-spin" : ""}
                />
                Try again
              </button>
              {!currentScanId && (
                <button
                  type="button"
                  onClick={() => navigate("/scans")}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  View all scans
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-full bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-[1500px] space-y-7 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        {/* Header */}
        <header className="flex flex-col justify-between gap-5 xl:flex-row xl:items-center">
          <div>
            <button
              type="button"
              onClick={() => navigate("/scans")}
              className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-emerald-700"
            >
              <ArrowLeft size={16} />
              Back to scans
            </button>

            <p className="text-sm font-medium text-emerald-700">
              Security overview
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
              Scan details
            </h1>
            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              Review security findings and remediation guidance for this scan.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void loadScan(true)}
            disabled={refreshing}
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-60 xl:self-center"
          >
            <RefreshCw
              size={17}
              className={refreshing ? "animate-spin" : ""}
            />
            Refresh
          </button>
        </header>

        {/* Scan identity */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div className="flex min-w-0 items-start gap-4">
              <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-700">
                <GitBranch size={24} />
              </div>
              <div className="min-w-0">
                <h2 className="break-words text-xl font-semibold text-slate-950">
                  {scan.repositoryName || "Repository scan"}
                </h2>
                <p className="mt-2 break-all text-sm text-slate-500">
                  Scan ID: {scan.id || scan._id || currentScanId}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Started {formatDate(scan.createdAt)}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge status={scan.status} />
              {scan.completedAt && (
                <span className="text-xs text-slate-500">
                  Completed {formatDate(scan.completedAt)}
                </span>
              )}
            </div>
          </div>
        </section>

        {/* Finding metrics */}
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <MetricCard
            title="Total findings"
            count={totalFindings}
            description="Findings reported by this scan"
            icon={<Activity size={22} />}
            iconClass="bg-emerald-50 text-emerald-700"
          />
          <MetricCard
            title="Critical"
            count={criticalCount}
            description="Highest-priority issues"
            icon={<ShieldAlert size={22} />}
            iconClass="bg-red-50 text-red-600"
          />
          <MetricCard
            title="High"
            count={highCount}
            description="Issues needing urgent attention"
            icon={<AlertTriangle size={22} />}
            iconClass="bg-orange-50 text-orange-600"
          />
          <MetricCard
            title="Medium"
            count={mediumCount}
            description="Issues to address soon"
            icon={<AlertCircle size={22} />}
            iconClass="bg-amber-50 text-amber-700"
          />
          <MetricCard
            title="Low"
            count={lowCount}
            description="Lower-priority observations"
            icon={<Info size={22} />}
            iconClass="bg-blue-50 text-blue-700"
          />
        </section>

        {/* Findings */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:p-6 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-lg font-semibold text-slate-950">
                Security findings
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Review detected issues, affected files and suggested fixes.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search findings..."
                aria-label="Search findings"
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10 sm:w-60"
              />

              <select
                value={severityFilter}
                onChange={(event) => setSeverityFilter(event.target.value)}
                aria-label="Filter findings by severity"
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-emerald-600"
              >
                <option value="all">All severities</option>
                <option value="critical">Critical</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
                <option value="info">Info</option>
              </select>
            </div>
          </div>

          {findings.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                {normalizedStatus === "Running" ||
                normalizedStatus === "Pending" ? (
                  <LoaderCircle size={26} className="animate-spin" />
                ) : (
                  <ShieldCheck size={26} />
                )}
              </div>
              <h3 className="mt-4 font-semibold text-slate-900">
                {normalizedStatus === "Running" ||
                normalizedStatus === "Pending"
                  ? "Scan is still in progress"
                  : "No finding details available"}
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                {normalizedStatus === "Running" ||
                normalizedStatus === "Pending"
                  ? "Refresh this page shortly to check whether the scan has completed."
                  : totalFindings > 0
                    ? "The API reports findings, but has not returned their individual details."
                    : "This scan returned no findings, or the API has not provided finding details."}
              </p>
              <button
                type="button"
                onClick={() => void loadScan(true)}
                disabled={refreshing}
                className="mt-5 inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-60"
              >
                <RefreshCw
                  size={15}
                  className={refreshing ? "animate-spin" : ""}
                />
                Refresh scan
              </button>
            </div>
          ) : filteredFindings.length === 0 ? (
            <div className="px-6 py-14 text-center">
              <p className="font-medium text-slate-800">
                No findings match your filters
              </p>
              <p className="mt-2 text-sm text-slate-500">
                Try another search term or severity.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSeverityFilter("all");
                }}
                className="mt-4 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {filteredFindings.map((finding, index) => {
                const filePath = finding.filePath || finding.path;
                const lineNumber = finding.lineNumber ?? finding.line;
                const key =
                  finding.id ||
                  `${finding.ruleId ?? "finding"}-${filePath ?? ""}-${index}`;

                return (
                  <article key={key} className="p-5 transition hover:bg-slate-50/70 sm:p-6">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div className="flex min-w-0 items-start gap-3">
                        <div className="mt-0.5 rounded-xl bg-slate-100 p-2.5 text-slate-600">
                          <FileCode2 size={19} />
                        </div>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-semibold text-slate-900">
                              {finding.title ||
                                finding.ruleId ||
                                "Security finding"}
                            </h3>
                            <SeverityBadge severity={finding.severity} />
                          </div>

                          {finding.ruleId && finding.title && (
                            <p className="mt-1 text-xs text-slate-400">
                              Rule: {finding.ruleId}
                            </p>
                          )}

                          <p className="mt-2 text-sm leading-6 text-slate-600">
                            {finding.description ||
                              finding.message ||
                              "No description was provided by the scan API."}
                          </p>

                          {filePath && (
                            <div className="mt-3 inline-flex max-w-full items-start gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600">
                              <Code2 size={14} className="mt-0.5 shrink-0" />
                              <span className="break-all font-mono">
                                {filePath}
                                {lineNumber != null && `:${lineNumber}`}
                              </span>
                            </div>
                          )}

                          {(finding.recommendation || finding.remediation) && (
                            <div className="mt-4 rounded-xl border border-emerald-100 bg-emerald-50/60 p-4">
                              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-emerald-800">
                                <ShieldCheck size={15} />
                                Recommended fix
                              </p>
                              <p className="mt-2 text-sm leading-6 text-slate-700">
                                {finding.recommendation || finding.remediation}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>

                      {finding.filePath && (
                        <span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-slate-400">
                          File reference
                          <ExternalLink size={13} />
                        </span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {findings.length > 0 && (
            <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-4 text-xs text-slate-500 sm:px-6">
              Showing {filteredFindings.length} of {findings.length} findings
            </div>
          )}
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-xs text-slate-400">
          <span>ShipGuard AI · Scan report</span>
          <span className="inline-flex items-center gap-2">
            <ShieldCheck size={14} />
            Results supplied by the scan API
          </span>
        </footer>
      </div>
    </div>
  );
}
