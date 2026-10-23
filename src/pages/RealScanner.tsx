
import { useState } from "react";
import type { FormEvent } from "react";
import axios from "axios";
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  LoaderCircle,
  Search,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { scanGitHubRepository } from "../services/api";
import type { RealScanResponse } from "../services/api";

type Finding = {
  id: string;
  title: string;
  severity: string;
  category: string;
  target: string;
  packageName?: string;
  installedVersion?: string;
  fixedVersion?: string;
  description?: string;
  resolution?: string;
  line?: number;
};

function extractFindings(report: RealScanResponse["report"]): Finding[] {
  const findings: Finding[] = [];

  for (const result of report.Results ?? []) {
    for (const item of result.Vulnerabilities ?? []) {
      findings.push({
        id: item.VulnerabilityID || "Unknown vulnerability",
        title: item.Title || item.VulnerabilityID || "Vulnerability detected",
        severity: item.Severity || "UNKNOWN",
        category: "Vulnerability",
        target: result.Target || "Unknown target",
        packageName: item.PkgName,
        installedVersion: item.InstalledVersion,
        fixedVersion: item.FixedVersion,
        description: item.Description,
      });
    }

    for (const item of result.Misconfigurations ?? []) {
      findings.push({
        id: item.ID || item.Title || "Unknown configuration issue",
        title: item.Title || item.ID || "Misconfiguration detected",
        severity: item.Severity || "UNKNOWN",
        category: "Misconfiguration",
        target: result.Target || "Unknown target",
        description: item.Description,
        resolution: item.Resolution,
      });
    }

    for (const item of result.Secrets ?? []) {
      findings.push({
        id: item.RuleID || "Secret detected",
        title: item.Title || "Potential secret detected",
        severity: item.Severity || "UNKNOWN",
        category: "Secret",
        target: result.Target || "Unknown target",
        line: item.StartLine,
      });
    }
  }

  return findings;
}

function severityStyle(severity: string) {
  switch (severity.toUpperCase()) {
    case "CRITICAL":
      return "bg-red-100 text-red-800";
    case "HIGH":
      return "bg-orange-100 text-orange-800";
    case "MEDIUM":
      return "bg-amber-100 text-amber-800";
    case "LOW":
      return "bg-blue-100 text-blue-800";
    default:
      return "bg-slate-100 text-slate-700";
  }
}

export default function RealScanner() {
  const [repositoryUrl, setRepositoryUrl] = useState("");
  const [branch, setBranch] = useState("main");
  const [loading, setLoading] = useState(false);
  const [scan, setScan] = useState<RealScanResponse | null>(null);
  const [error, setError] = useState("");

  async function handleScan(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setScan(null);
    setLoading(true);

    try {
      const result = await scanGitHubRepository({
        repositoryUrl: repositoryUrl.trim(),
        branch: branch.trim() || undefined,
      });

      setScan(result);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message ||
            err.response?.data?.title ||
            err.message ||
            "The scan failed. Check that the backend is running."
        );
      } else {
        setError("An unexpected error occurred while scanning.");
      }
    } finally {
      setLoading(false);
    }
  }

  const findings = scan ? extractFindings(scan.report) : [];

  const count = (severity: string) =>
    findings.filter(
      (item) => item.severity.toUpperCase() === severity
    ).length;

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:px-8">
      <div className="mx-auto max-w-6xl space-y-7">
        <header>
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-emerald-700">
            <ShieldCheck size={18} />
            ShipGuard AI / Security Scanner
          </div>
          <h1 className="text-3xl font-bold tracking-tight">
            Scan before you ship
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            Inspect a public GitHub repository for supported dependency
            vulnerabilities, exposed secrets, and configuration risks.
          </p>
        </header>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
          <form onSubmit={handleScan} className="space-y-4">
            <div>
              <label
                htmlFor="repositoryUrl"
                className="mb-2 block text-sm font-semibold"
              >
                Public GitHub repository URL
              </label>
              <input
                id="repositoryUrl"
                type="url"
                required
                value={repositoryUrl}
                onChange={(event) => setRepositoryUrl(event.target.value)}
                placeholder="https://github.com/owner/repository"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-emerald-600 focus:ring-4 focus:ring-emerald-50"
              />
            </div>

            <div>
              <label
                htmlFor="branch"
                className="mb-2 block text-sm font-semibold"
              >
                Branch
              </label>
              <input
                id="branch"
                value={branch}
                onChange={(event) => setBranch(event.target.value)}
                placeholder="main"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-emerald-600 focus:ring-4 focus:ring-emerald-50"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              {loading ? (
                <>
                  <LoaderCircle className="animate-spin" size={18} />
                  Running real scan...
                </>
              ) : (
                <>
                  <Search size={18} />
                  Scan repository
                </>
              )}
            </button>

            {loading && (
              <p role="status" className="text-sm text-slate-500">
                Cloning the repository and running security checks. This
                may take several minutes. Keep this page open.
              </p>
            )}
          </form>
        </section>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
          >
            <XCircle className="mt-0.5 shrink-0" size={20} />
            <div>
              <p className="font-semibold">Scan failed</p>
              <p className="mt-1 break-words">{error}</p>
              <p className="mt-2">
                Check the API, Trivy installation, Git installation, and
                selected branch.
              </p>
            </div>
          </div>
        )}

        {scan && (
          <>
            <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 shrink-0 text-emerald-700" />
                <div className="min-w-0">
                  <h2 className="font-bold text-emerald-950">
                    Scan completed
                  </h2>
                  <a
                    href={scan.repositoryUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-flex max-w-full items-center gap-1 break-all text-sm text-emerald-800 underline"
                  >
                    {scan.repositoryUrl}
                    <ExternalLink size={14} className="shrink-0" />
                  </a>
                  <p className="mt-2 text-sm text-emerald-900">
                    {findings.length} finding(s) reported by the scanner.
                    This is not a guarantee that the repository is secure.
                  </p>
                </div>
              </div>
            </section>

            <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {[
                { label: "Critical", value: count("CRITICAL"), color: "text-red-700" },
                { label: "High", value: count("HIGH"), color: "text-orange-700" },
                { label: "Medium", value: count("MEDIUM"), color: "text-amber-700" },
                { label: "Low", value: count("LOW"), color: "text-blue-700" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <p className="text-sm text-slate-500">{item.label}</p>
                  <p className={`mt-2 text-3xl font-bold ${item.color}`}>
                    {item.value}
                  </p>
                </div>
              ))}
            </section>

            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-200 p-5">
                <h2 className="text-lg font-bold">Security findings</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Review the evidence and recommended remediation for each
                  reported issue.
                </p>
              </div>

              {findings.length === 0 ? (
                <div className="p-10 text-center">
                  <ShieldCheck
                    className="mx-auto text-emerald-600"
                    size={36}
                  />
                  <h3 className="mt-3 font-semibold">
                    No findings reported
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    The checks that ran did not report findings. This does
                    not mean every possible security issue has been ruled out.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {findings.map((finding, index) => (
                    <article key={`${finding.id}-${finding.target}-${index}`} className="p-5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-bold ${severityStyle(finding.severity)}`}
                        >
                          {finding.severity.toUpperCase()}
                        </span>
                        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                          {finding.category}
                        </span>
                        <span className="break-all text-xs text-slate-500">
                          {finding.id}
                        </span>
                      </div>

                      <h3 className="mt-3 font-semibold">{finding.title}</h3>

                      <p className="mt-1 break-all text-sm text-slate-500">
                        {finding.target}
                      </p>

                      {finding.packageName && (
                        <div className="mt-3 rounded-lg bg-slate-50 p-3 text-sm">
                          <p>
                            <span className="font-semibold">Package:</span>{" "}
                            {finding.packageName}
                          </p>
                          {finding.installedVersion && (
                            <p className="mt-1">
                              <span className="font-semibold">Installed:</span>{" "}
                              {finding.installedVersion}
                            </p>
                          )}
                          {finding.fixedVersion && (
                            <p className="mt-1">
                              <span className="font-semibold">Fix available in:</span>{" "}
                              {finding.fixedVersion}
                            </p>
                          )}
                        </div>
                      )}

                      {finding.description && (
                        <p className="mt-3 whitespace-pre-line text-sm leading-6 text-slate-700">
                          {finding.description}
                        </p>
                      )}

                      {finding.resolution && (
                        <div className="mt-3 flex gap-2 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-900">
                          <AlertTriangle size={18} className="shrink-0" />
                          <p>
                            <span className="font-semibold">
                              Recommended resolution:{" "}
                            </span>
                            {finding.resolution}
                          </p>
                        </div>
                      )}

                      {finding.line && (
                        <p className="mt-2 text-xs text-slate-500">
                          Reported line: {finding.line}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </main>
  );
}
