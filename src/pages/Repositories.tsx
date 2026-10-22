
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  CircleDashed,
  Code2,
  GitBranch,
  LoaderCircle,
  Plus,
  RefreshCw,
  Search,
  ShieldAlert,
  Trash2,
  X,
  ScanSearch,
  Clock3,
} from "lucide-react";

import {
  createRepository,
  deleteRepository,
  getRepositories,
  getScans,
  startScan,
  type Repository,
  type Scan,
} from "../services/api";

type RepositoryStatus =
  | "all"
  | "scanned"
  | "not-scanned";

function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data;

    if (typeof data === "string") return data;

    if (typeof data?.message === "string") {
      return data.message;
    }

    if (typeof data?.title === "string") {
      return data.title;
    }

    if (!error.response) {
      return "Cannot reach the API. Check that the backend is running.";
    }

    if (error.response.status === 404) {
      return "This API endpoint does not exist yet. Check your backend routes.";
    }

    return `Request failed (${error.response.status}). Please try again.`;
  }

  return "Something went wrong. Please try again.";
}

function formatDate(value?: string) {
  if (!value) return "Never";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Unknown";

  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function isScanned(repository: Repository, scans: Scan[]) {
  return Boolean(
    repository.lastScanAt ||
    scans.some(
      (scan) =>
        scan.repositoryId === repository.id &&
        ["completed", "complete", "succeeded", "success"].includes(
          scan.status.toLowerCase()
        )
    )
  );
}

function statusLabel(status?: string) {
  const value = (status || "unknown").toLowerCase();

  if (["completed", "complete", "succeeded", "success"].includes(value)) {
    return "Completed";
  }

  if (["running", "queued", "pending", "inprogress", "in_progress"].includes(value)) {
    return "In progress";
  }

  if (["failed", "error"].includes(value)) {
    return "Failed";
  }

  return status || "Not scanned";
}

function statusClasses(status?: string) {
  const value = (status || "").toLowerCase();

  if (["completed", "complete", "succeeded", "success"].includes(value)) {
    return "bg-emerald-50 text-emerald-700";
  }

  if (["running", "queued", "pending", "inprogress", "in_progress"].includes(value)) {
    return "bg-blue-50 text-blue-700";
  }

  if (["failed", "error"].includes(value)) {
    return "bg-red-50 text-red-700";
  }

  return "bg-slate-100 text-slate-600";
}

export default function Repositories() {
  const navigate = useNavigate();

  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [scans, setScans] = useState<Scan[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [pageError, setPageError] = useState("");
  const [notice, setNotice] = useState("");

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<RepositoryStatus>("all");

  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [branch, setBranch] = useState("main");

  const [scanningId, setScanningId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Repository | null>(null);

  const loadData = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setPageError("");

    try {
      const [repositoryData, scanData] = await Promise.all([
        getRepositories(),
        getScans(),
      ]);

      setRepositories(repositoryData);
      setScans(scanData);
    } catch (error) {
      setPageError(getErrorMessage(error));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const filteredRepositories = useMemo(() => {
    const query = search.trim().toLowerCase();

    return repositories.filter((repository) => {
      const matchesSearch =
        !query ||
        repository.name.toLowerCase().includes(query) ||
        repository.url.toLowerCase().includes(query) ||
        (repository.branch || "").toLowerCase().includes(query);

      const scanned = isScanned(repository, scans);

      const matchesFilter =
        filter === "all" ||
        (filter === "scanned" && scanned) ||
        (filter === "not-scanned" && !scanned);

      return matchesSearch && matchesFilter;
    });
  }, [repositories, scans, search, filter]);

  const completedScans = scans.filter((scan) =>
    ["completed", "complete", "succeeded", "success"].includes(
      scan.status.toLowerCase()
    )
  );

  const totalFindings = completedScans.reduce(
    (total, scan) => total + (scan.findingsCount ?? scan.findings?.length ?? 0),
    0
  );

  async function handleCreateRepository(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setFormError("");
    setNotice("");

    const cleanName = name.trim();
    const cleanUrl = url.trim();
    const cleanBranch = branch.trim() || "main";

    if (!cleanName || !cleanUrl) {
      setFormError("Repository name and URL are required.");
      return;
    }

    let parsedUrl: URL;

    try {
      parsedUrl = new URL(cleanUrl);
    } catch {
      setFormError("Enter a valid repository URL.");
      return;
    }

    if (
      !["https:", "http:"].includes(parsedUrl.protocol) ||
      !parsedUrl.hostname
    ) {
      setFormError("Use a valid HTTP or HTTPS repository URL.");
      return;
    }

    setSaving(true);

    try {
      const created = await createRepository({
        name: cleanName,
        url: cleanUrl,
        branch: cleanBranch,
        provider: parsedUrl.hostname.toLowerCase().includes("github")
          ? "GitHub"
          : "Git",
      });

      setRepositories((current) => [
        created,
        ...current.filter((item) => item.id !== created.id),
      ]);

      setName("");
      setUrl("");
      setBranch("main");
      setShowForm(false);
      setNotice("Repository added successfully.");
    } catch (error) {
      setFormError(getErrorMessage(error));
    } finally {
      setSaving(false);
    }
  }

  async function handleStartScan(repository: Repository) {
    setPageError("");
    setNotice("");
    setScanningId(repository.id);

    try {
      const result = await startScan(repository.id);

      setScans((current) => [
        result,
        ...current.filter((scan) => scan.id !== result.id),
      ]);

      setNotice(
        `Scan request submitted for ${repository.name}.`
      );

      // Open the report if the backend returns a scan ID.
      if (result.id) {
        navigate(`/scans/${encodeURIComponent(result.id)}`);
      } else {
        await loadData(true);
      }
    } catch (error) {
      setPageError(getErrorMessage(error));
    } finally {
      setScanningId(null);
    }
  }

  async function handleDeleteRepository() {
    if (!deleteTarget) return;

    const target = deleteTarget;
    setDeletingId(target.id);
    setPageError("");
    setNotice("");

    try {
      await deleteRepository(target.id);

      setRepositories((current) =>
        current.filter((item) => item.id !== target.id)
      );

      setDeleteTarget(null);
      setNotice(`Repository "${target.name}" was deleted.`);
    } catch (error) {
      setPageError(getErrorMessage(error));
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-7">
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-emerald-700">
              <Code2 size={17} />
              Project workspace
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Repositories
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Manage your projects and inspect their production readiness.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => void loadData(true)}
              disabled={refreshing || loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-60"
            >
              <RefreshCw
                size={16}
                className={refreshing ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <button
              type="button"
              onClick={() => {
                setFormError("");
                setShowForm(true);
              }}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700"
            >
              <Plus size={18} />
              Add repository
            </button>
          </div>
        </header>

        {pageError && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
          >
            <AlertCircle size={19} className="mt-0.5 shrink-0" />
            <div className="flex-1">{pageError}</div>
            <button
              type="button"
              aria-label="Dismiss error"
              onClick={() => setPageError("")}
            >
              <X size={17} />
            </button>
          </div>
        )}

        {notice && (
          <div
            role="status"
            className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"
          >
            <CheckCircle2 size={18} />
            <span className="flex-1">{notice}</span>
            <button type="button" onClick={() => setNotice("")}>
              <X size={17} />
            </button>
          </div>
        )}

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: "Total repositories",
              value: repositories.length,
              icon: GitBranch,
            },
            {
              label: "Scanned repositories",
              value: repositories.filter((repo) => isScanned(repo, scans)).length,
              icon: CheckCircle2,
            },
            {
              label: "Completed scans",
              value: completedScans.length,
              icon: ScanSearch,
            },
            {
              label: "Reported findings",
              value: totalFindings,
              icon: ShieldAlert,
            },
          ].map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-900/[0.02]"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-500">{stat.label}</p>
                  <span className="rounded-xl bg-emerald-50 p-2 text-emerald-700">
                    <Icon size={19} />
                  </span>
                </div>
                <p className="mt-4 text-3xl font-bold text-slate-900">
                  {loading ? "—" : stat.value}
                </p>
              </div>
            );
          })}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by name, URL, or branch..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { value: "all", label: "All repositories" },
                { value: "scanned", label: "Scanned" },
                { value: "not-scanned", label: "Not scanned" },
              ].map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() =>
                    setFilter(option.value as RepositoryStatus)
                  }
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                    filter === option.value
                      ? "bg-emerald-600 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold text-slate-900">
              Your repositories
            </h2>
            <span className="text-sm text-slate-500">
              {filteredRepositories.length} shown
            </span>
          </div>

          {loading ? (
            <div className="flex min-h-56 items-center justify-center rounded-2xl border border-slate-200 bg-white">
              <div className="flex items-center gap-3 text-sm text-slate-500">
                <LoaderCircle className="animate-spin" size={20} />
                Loading repositories...
              </div>
            </div>
          ) : filteredRepositories.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                <GitBranch size={26} />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                {repositories.length === 0
                  ? "Add your first repository"
                  : "No repositories found"}
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                {repositories.length === 0
                  ? "Add a project to begin managing scans and production-readiness reports."
                  : "Try another search or change the selected filter."}
              </p>

              {repositories.length === 0 && (
                <button
                  type="button"
                  onClick={() => setShowForm(true)}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                  <Plus size={17} />
                  Add repository
                </button>
              )}
            </div>
          ) : (
            <div className="grid gap-4 xl:grid-cols-2">
              {filteredRepositories.map((repository) => {
                const repositoryScans = scans
                  .filter((scan) => scan.repositoryId === repository.id)
                  .sort((a, b) => {
                    const dateA = new Date(a.createdAt || 0).getTime();
                    const dateB = new Date(b.createdAt || 0).getTime();
                    return dateB - dateA;
                  });

                const latestScan = repositoryScans[0];
                const scanned = isScanned(repository, scans);
                const isScanning = scanningId === repository.id;

                return (
                  <article
                    key={repository.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-emerald-200 hover:shadow-md"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white">
                        <Code2 size={23} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="break-words font-semibold text-slate-900">
                            {repository.name}
                          </h3>
                          <span
                            className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                              scanned
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {scanned ? "Previously scanned" : "Not scanned"}
                          </span>
                        </div>

                        <a
                          href={repository.url}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-2 inline-flex max-w-full items-center gap-1 break-all text-sm text-slate-500 hover:text-emerald-700"
                        >
                          {repository.url}
                          <ArrowUpRight
                            size={14}
                            className="shrink-0"
                          />
                        </a>

                        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                          <span className="inline-flex items-center gap-1">
                            <GitBranch size={14} />
                            {repository.branch || "main"}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock3 size={14} />
                            Last scan:{" "}
                            {formatDate(
                              repository.lastScanAt ||
                                latestScan?.completedAt ||
                                latestScan?.createdAt
                            )}
                          </span>
                        </div>
                      </div>
                    </div>

                    {latestScan && (
                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-3">
                        <div className="flex items-center gap-2">
                          {["completed", "complete", "succeeded", "success"].includes(
                            latestScan.status.toLowerCase()
                          ) ? (
                            <CheckCircle2 size={17} className="text-emerald-600" />
                          ) : (
                            <CircleDashed size={17} className="text-slate-500" />
                          )}

                          <span
                            className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusClasses(
                              latestScan.status
                            )}`}
                          >
                            {statusLabel(latestScan.status)}
                          </span>
                        </div>

                        <span className="text-xs text-slate-500">
                          {latestScan.findingsCount ??
                            latestScan.findings?.length ??
                            0}{" "}
                          finding(s)
                        </span>
                      </div>
                    )}

                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void handleStartScan(repository)}
                        disabled={isScanning || Boolean(scanningId)}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-3 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none"
                      >
                        {isScanning ? (
                          <LoaderCircle size={16} className="animate-spin" />
                        ) : (
                          <ScanSearch size={16} />
                        )}
                        {isScanning ? "Starting..." : "Run scan"}
                      </button>

                      {latestScan?.id && (
                        <Link
                          to={`/scans/${encodeURIComponent(latestScan.id)}`}
                          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                        >
                          View report
                          <ArrowUpRight size={15} />
                        </Link>
                      )}

                      <button
                        type="button"
                        onClick={() => setDeleteTarget(repository)}
                        disabled={Boolean(deletingId) || Boolean(scanningId)}
                        aria-label={`Delete ${repository.name}`}
                        className="ml-auto inline-flex items-center justify-center gap-2 rounded-xl border border-red-100 px-3 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                      >
                        <Trash2 size={16} />
                        <span className="hidden sm:inline">Delete</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-repository-title"
            className="my-auto w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="add-repository-title"
                  className="text-xl font-bold text-slate-900"
                >
                  Add repository
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Save a project to your ShipGuard workspace.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                aria-label="Close form"
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            {formError && (
              <div
                role="alert"
                className="mt-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
              >
                {formError}
              </div>
            )}

            <form
              onSubmit={handleCreateRepository}
              className="mt-6 space-y-5"
            >
              <div>
                <label
                  htmlFor="repository-name"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Repository name
                </label>
                <input
                  id="repository-name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="my-saas-project"
                  maxLength={120}
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
                />
              </div>

              <div>
                <label
                  htmlFor="repository-url"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Repository URL
                </label>
                <input
                  id="repository-url"
                  type="url"
                  value={url}
                  onChange={(event) => setUrl(event.target.value)}
                  placeholder="https://github.com/username/project"
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
                />
                <p className="mt-2 text-xs leading-5 text-slate-500">
                  Saving a URL does not grant private repository access.
                  Private repositories require a secure authorization flow.
                </p>
              </div>

              <div>
                <label
                  htmlFor="repository-branch"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Default branch
                </label>
                <input
                  id="repository-branch"
                  value={branch}
                  onChange={(event) => setBranch(event.target.value)}
                  placeholder="main"
                  maxLength={100}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10"
                />
              </div>

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  disabled={saving}
                  className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
                >
                  {saving && (
                    <LoaderCircle size={17} className="animate-spin" />
                  )}
                  {saving ? "Saving..." : "Save repository"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-repository-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <Trash2 size={22} />
            </div>

            <h2
              id="delete-repository-title"
              className="mt-4 text-xl font-bold text-slate-900"
            >
              Delete repository?
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              This will remove{" "}
              <strong className="text-slate-800">
                {deleteTarget.name}
              </strong>{" "}
              from your repository list. Existing scan reports may remain
              stored unless your backend explicitly deletes them.
            </p>

            {pageError && (
              <p role="alert" className="mt-3 text-sm text-red-600">
                {pageError}
              </p>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                disabled={Boolean(deletingId)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={() => void handleDeleteRepository()}
                disabled={Boolean(deletingId)}
                className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
              >
                {deletingId ? (
                  <LoaderCircle size={16} className="animate-spin" />
                ) : (
                  <Trash2 size={16} />
                )}
                {deletingId ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
