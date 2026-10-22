
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import axios from "axios";
import {
  CheckCircle2,
  CircleUserRound,
  Clock3,
  Eye,
  EyeOff,
  Fingerprint,
  GitBranch,
  LoaderCircle,
  LockKeyhole,
  LogOut,
  Mail,
  RefreshCw,
  Save,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";
import {
  changeSettingsPassword,
  getSettingsProfile,
  updateSettingsProfile,
} from "../services/api";

type Notice = {
  type: "success" | "error";
  text: string;
};

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10";

function getErrorMessage(err: unknown, fallback: string) {
  if (axios.isAxiosError(err)) {
    return String(
      err.response?.data?.message ??
        err.response?.data?.title ??
        fallback,
    );
  }

  return fallback;
}

function getInitials(name: string) {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "U"
  );
}

export default function Settings() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  const [notice, setNotice] = useState<Notice | null>(null);
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  async function loadProfile(isRefresh = false) {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);

    try {
      const profile = await getSettingsProfile();
      setName(profile.name ?? "");
      setEmail(profile.email ?? "");
      setNotice(null);
    } catch (err) {
      setNotice({
        type: "error",
        text: getErrorMessage(err, "Unable to load your profile."),
      });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    void loadProfile();
  }, []);

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(null);

    const trimmedName = name.trim();

    if (trimmedName.length < 2 || trimmedName.length > 80) {
      setNotice({
        type: "error",
        text: "Your name must contain between 2 and 80 characters.",
      });
      return;
    }

    setSavingProfile(true);

    try {
      await updateSettingsProfile(trimmedName);
      setName(trimmedName);
      setNotice({
        type: "success",
        text: "Profile updated successfully.",
      });
    } catch (err) {
      setNotice({
        type: "error",
        text: getErrorMessage(err, "Unable to update your profile."),
      });
    } finally {
      setSavingProfile(false);
    }
  }

  async function savePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(null);

    if (newPassword.length < 12 || newPassword.length > 128) {
      setNotice({
        type: "error",
        text: "Your new password must contain 12–128 characters.",
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      setNotice({
        type: "error",
        text: "The new passwords do not match.",
      });
      return;
    }

    if (newPassword === currentPassword) {
      setNotice({
        type: "error",
        text: "Choose a password different from your current password.",
      });
      return;
    }

    setSavingPassword(true);

    try {
      await changeSettingsPassword(currentPassword, newPassword);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setShowCurrent(false);
      setShowNew(false);
      setShowConfirm(false);
      setNotice({
        type: "success",
        text: "Password changed successfully.",
      });
    } catch (err) {
      setNotice({
        type: "error",
        text: getErrorMessage(err, "Unable to change password."),
      });
    } finally {
      setSavingPassword(false);
    }
  }

  function logout() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");
    localStorage.removeItem("refreshToken");
    window.location.assign("/login");
  }

  if (loading) {
    return (
      <div className="flex min-h-72 items-center justify-center bg-slate-50">
        <LoaderCircle className="mr-3 animate-spin text-emerald-700" size={22} />
        <span className="text-sm text-slate-500">Loading settings...</span>
      </div>
    );
  }

  const initials = getInitials(name);

  return (
    <div className="min-h-full bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-[1500px] space-y-7 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        {/* Header */}
        <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-medium text-emerald-700">
              Workspace preferences
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-950">
              Settings
            </h1>
            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              Manage your account, profile and security preferences.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void loadProfile(true)}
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

        {/* Feedback */}
        {notice && (
          <div
            role={notice.type === "error" ? "alert" : "status"}
            className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
              notice.type === "error"
                ? "border-red-200 bg-red-50 text-red-700"
                : "border-emerald-200 bg-emerald-50 text-emerald-800"
            }`}
          >
            {notice.type === "error" ? (
              <ShieldCheck size={18} className="mt-0.5 shrink-0" />
            ) : (
              <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
            )}
            <p className="flex-1">{notice.text}</p>
            <button
              type="button"
              onClick={() => setNotice(null)}
              aria-label="Dismiss notification"
              className="rounded-md p-1 hover:bg-black/5"
            >
              <X size={16} />
            </button>
          </div>
        )}

        {/* Overview cards */}
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-slate-500">Account profile</p>
                <h2 className="mt-3 text-xl font-semibold text-slate-950">
                  {name || "Your account"}
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Personal account information
                </p>
              </div>
              <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-700">
                <CircleUserRound size={23} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-sm text-slate-500">Email address</p>
                <h2 className="mt-3 break-all text-lg font-semibold text-slate-950">
                  {email || "Not available"}
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Registered account email
                </p>
              </div>
              <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-700">
                <Mail size={23} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:col-span-2 xl:col-span-1">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-slate-500">Security settings</p>
                <h2 className="mt-3 text-xl font-semibold text-slate-950">
                  Password
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  Manage your account credentials
                </p>
              </div>
              <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-700">
                <ShieldCheck size={23} />
              </div>
            </div>
          </div>
        </div>

        {/* Forms */}
        <div className="grid items-start gap-6 xl:grid-cols-2">
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-5">
              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
                <UserRound size={21} />
              </div>
              <div>
                <h2 className="font-semibold text-slate-950">
                  Profile information
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Edit your account details.
                </p>
              </div>
            </div>

            <form onSubmit={saveProfile} className="space-y-5 p-6">
              <div className="flex items-center gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-base font-semibold text-emerald-800">
                  {initials}
                </div>
                <div className="min-w-0">
                  <p className="font-medium text-slate-900">
                    {name || "Your profile"}
                  </p>
                  <p className="mt-1 truncate text-sm text-slate-500">
                    {email || "Email unavailable"}
                  </p>
                </div>
              </div>

              <div>
                <label
                  htmlFor="settings-name"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Full name
                </label>
                <input
                  id="settings-name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                  minLength={2}
                  maxLength={80}
                  autoComplete="name"
                  className={inputClass}
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label
                  htmlFor="settings-email"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Email address
                </label>
                <input
                  id="settings-email"
                  type="email"
                  value={email}
                  readOnly
                  className={`${inputClass} cursor-not-allowed bg-slate-50 text-slate-500`}
                />
                <p className="mt-2 text-xs text-slate-500">
                  Email editing is not available in this prototype.
                </p>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <button
                  type="submit"
                  disabled={savingProfile}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {savingProfile ? (
                    <LoaderCircle size={17} className="animate-spin" />
                  ) : (
                    <Save size={17} />
                  )}
                  {savingProfile ? "Saving..." : "Save changes"}
                </button>
              </div>
            </form>
          </section>

          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-5">
              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
                <LockKeyhole size={21} />
              </div>
              <div>
                <h2 className="font-semibold text-slate-950">
                  Change password
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Keep your ShipGuard account secure.
                </p>
              </div>
            </div>

            <form onSubmit={savePassword} className="space-y-5 p-6">
              {[
                {
                  id: "current-password",
                  label: "Current password",
                  value: currentPassword,
                  setter: setCurrentPassword,
                  visible: showCurrent,
                  toggle: () => setShowCurrent((value) => !value),
                  autocomplete: "current-password",
                  placeholder: "Enter current password",
                },
                {
                  id: "new-password",
                  label: "New password",
                  value: newPassword,
                  setter: setNewPassword,
                  visible: showNew,
                  toggle: () => setShowNew((value) => !value),
                  autocomplete: "new-password",
                  placeholder: "At least 12 characters",
                },
                {
                  id: "confirm-password",
                  label: "Confirm new password",
                  value: confirmPassword,
                  setter: setConfirmPassword,
                  visible: showConfirm,
                  toggle: () => setShowConfirm((value) => !value),
                  autocomplete: "new-password",
                  placeholder: "Repeat new password",
                },
              ].map((field) => (
                <div key={field.id}>
                  <label
                    htmlFor={field.id}
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    {field.label}
                  </label>
                  <div className="relative">
                    <input
                      id={field.id}
                      type={field.visible ? "text" : "password"}
                      value={field.value}
                      onChange={(event) => field.setter(event.target.value)}
                      autoComplete={field.autocomplete}
                      required
                      maxLength={128}
                      minLength={
                        field.id === "current-password" ? undefined : 12
                      }
                      placeholder={field.placeholder}
                      className={`${inputClass} pr-12`}
                    />
                    <button
                      type="button"
                      onClick={field.toggle}
                      aria-label={
                        field.visible ? "Hide password" : "Show password"
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                    >
                      {field.visible ? (
                        <EyeOff size={17} />
                      ) : (
                        <Eye size={17} />
                      )}
                    </button>
                  </div>
                </div>
              ))}

              <div className="rounded-xl border border-emerald-100 bg-emerald-50/70 p-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck
                    size={18}
                    className="mt-0.5 shrink-0 text-emerald-700"
                  />
                  <div>
                    <p className="text-sm font-medium text-emerald-900">
                      Password protection
                    </p>
                    <p className="mt-1 text-xs leading-5 text-emerald-800/80">
                      Use a unique password with at least 12 characters. Your
                      current password is verified before saving.
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <button
                  type="submit"
                  disabled={savingPassword}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {savingPassword ? (
                    <LoaderCircle size={17} className="animate-spin" />
                  ) : (
                    <Fingerprint size={17} />
                  )}
                  {savingPassword ? "Updating..." : "Update password"}
                </button>
              </div>
            </form>
          </section>
        </div>

        {/* Logout */}
        <section className="flex flex-col justify-between gap-5 rounded-2xl border border-red-100 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-red-50 p-3 text-red-600">
              <LogOut size={21} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">Sign out</h2>
              <p className="mt-1 max-w-xl text-sm leading-6 text-slate-500">
                Sign out of ShipGuard AI on this browser and clear locally
                stored authentication credentials.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={logout}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-5 py-3 text-sm font-semibold text-red-700 transition hover:bg-red-50"
          >
            <LogOut size={17} />
            Log out
          </button>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-xs text-slate-400">
          <span>ShipGuard AI · Account settings</span>
          <span className="inline-flex items-center gap-2">
            <Clock3 size={14} />
            Settings are saved through your account API
          </span>
        </footer>
      </div>
    </div>
  );
}
