
import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  Eye,
  EyeOff,
  ArrowRight,
  GitBranch,
  LockKeyhole,
  ScanLine,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";
import api from "../services/api";

interface AuthResponse {
  accessToken: string;
  userId: string;
  name: string;
  email: string;
  role: string;
}

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const from =
    (location.state as { from?: string } | null)?.from || "/dashboard";

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Enter your email and password.");
      return;
    }

    setLoading(true);

    try {
      const response = await api.post<AuthResponse>("/auth/login", {
        email: email.trim(),
        password,
      });

      const data = response.data;

      if (!data.accessToken) {
        throw new Error("The server did not return an access token.");
      }

      localStorage.setItem("accessToken", data.accessToken);
      localStorage.setItem(
        "user",
        JSON.stringify({
          id: data.userId,
          name: data.name,
          email: data.email,
          role: data.role,
        })
      );

      navigate(from, { replace: true });
    } catch (err: unknown) {
      const message =
        typeof err === "object" && err !== null && "response" in err
          ? (err as {
              response?: {
                data?: { message?: string; title?: string };
                status?: number;
              };
            }).response
          : undefined;

      if (message?.status === 401) {
        setError("Incorrect email or password.");
      } else {
        setError(
          message?.data?.message ||
            message?.data?.title ||
            "Unable to sign in. Check your connection and try again."
        );
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f8f4] text-slate-900">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* Left: brand panel */}
        <section className="relative hidden overflow-hidden bg-[#123d32] px-12 py-10 text-white lg:flex lg:flex-col lg:justify-between xl:px-16">
          <div className="absolute -right-32 top-24 h-96 w-96 rounded-full border border-white/10" />
          <div className="absolute -right-20 top-36 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl" />

          <Link to="/" className="relative flex w-fit items-center gap-3">
            <div className="rounded-xl bg-white/10 p-2.5 ring-1 ring-white/15">
              <ShieldCheck size={27} />
            </div>
            <span className="text-xl font-bold tracking-tight">
              ShipGuard<span className="text-emerald-300"> AI</span>
            </span>
          </Link>

          <div className="relative max-w-xl py-12">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200/20 bg-white/5 px-3 py-1.5 text-xs text-emerald-100">
              <span className="h-2 w-2 rounded-full bg-emerald-300" />
              Security built for developers
            </div>

            <h1 className="text-5xl font-semibold leading-[1.13] tracking-tight xl:text-6xl">
              Ship code.
              <br />
              Not
              <span className="text-emerald-300"> vulnerabilities.</span>
            </h1>

            <p className="mt-6 max-w-md text-base leading-7 text-emerald-50/75">
              Bring your repositories and security workflows together in one
              place. Find risks earlier and ship with greater confidence.
            </p>

            <div className="mt-10 space-y-4">
              {[
                {
                  icon: GitBranch,
                  title: "Your repositories, together",
                  text: "Keep your code projects organized.",
                },
                {
                  icon: ScanLine,
                  title: "A clearer security workflow",
                  text: "Review scans and findings in one workspace.",
                },
                {
                  icon: LockKeyhole,
                  title: "Your account, protected",
                  text: "Sign in using your personal credentials.",
                },
              ].map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex items-center gap-4">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <Icon size={20} className="text-emerald-200" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{title}</p>
                    <p className="mt-1 text-sm text-emerald-50/60">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="relative text-xs text-emerald-50/50">
            ShipGuard AI · Developer security workspace
          </p>
        </section>

        {/* Right: login form */}
        <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-10">
          <div className="w-full max-w-md">
            <Link to="/" className="mb-12 flex w-fit items-center gap-2 lg:hidden">
              <div className="rounded-xl bg-[#123d32] p-2 text-white">
                <ShieldCheck size={23} />
              </div>
              <span className="text-lg font-bold">
                ShipGuard <span className="text-emerald-700">AI</span>
              </span>
            </Link>

            <div className="mb-8">
              <p className="text-sm font-semibold text-emerald-800">
                Welcome back
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight">
                Sign in to ShipGuard
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                Enter your account details to access your security workspace.
              </p>
            </div>

            {error && (
              <div
                role="alert"
                className="mb-5 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700"
              >
                <AlertCircle size={18} className="mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-700 focus:ring-4 focus:ring-emerald-700/10"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label
                    htmlFor="password"
                    className="text-sm font-medium text-slate-700"
                  >
                    Password
                  </label>
                </div>

                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 pr-12 text-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-700 focus:ring-4 focus:ring-emerald-700/10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((current) => !current)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 hover:text-slate-700"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#123d32] px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#194f41] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <LoaderCircle size={18} className="animate-spin" />
                    Signing in…
                  </>
                ) : (
                  <>
                    Sign in to your account
                    <ArrowRight size={17} />
                  </>
                )}
              </button>
            </form>

            <div className="my-7 flex items-center gap-4">
              <div className="h-px flex-1 bg-slate-200" />
              <span className="text-xs text-slate-400">NEW TO SHIPGUARD?</span>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            <p className="text-center text-sm text-slate-600">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-semibold text-emerald-800 hover:text-emerald-950"
              >
                Create an account
              </Link>
            </p>

            <p className="mt-10 text-center text-xs leading-5 text-slate-400">
              By continuing, you agree to use ShipGuard responsibly and keep
              your account credentials secure.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
