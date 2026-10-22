
import axios from "axios";

// --------------------------------------------------
// API CONFIGURATION
// --------------------------------------------------

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15_000,
});

// Attach JWT to requests when available.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;

// --------------------------------------------------
// AUTHENTICATION TYPES
// --------------------------------------------------

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  accessToken?: string;
  token?: string;
  user?: {
    id?: string;
    name?: string;
    email?: string;
    role?: string;
  };
  message?: string;
}

// --------------------------------------------------
// AUTHENTICATION API
// --------------------------------------------------

export async function registerUser(
  payload: RegisterRequest
): Promise<AuthResponse> {
  const response = await api.post<AuthResponse>(
    "/auth/register",
    payload
  );

  return response.data;
}

export async function loginUser(
  payload: LoginRequest
): Promise<AuthResponse> {
  const response = await api.post<AuthResponse>(
    "/auth/login",
    payload
  );

  return response.data;
}

// --------------------------------------------------
// HEALTH CHECK
// --------------------------------------------------

export async function checkApiHealth() {
  const response = await api.get("/health");
  return response.data;
}

// --------------------------------------------------
// SETTINGS TYPES & API
// --------------------------------------------------

export interface UserSettingsProfile {
  name: string;
  email: string;
}

export async function getSettingsProfile(): Promise<UserSettingsProfile> {
  const response = await api.get<UserSettingsProfile>(
    "/settings/profile"
  );

  return response.data;
}

export async function updateSettingsProfile(
  name: string
): Promise<void> {
  await api.put("/settings/profile", { name });
}

export async function changeSettingsPassword(
  currentPassword: string,
  newPassword: string
): Promise<void> {
  await api.put("/settings/password", {
    currentPassword,
    newPassword,
  });
}

// --------------------------------------------------
// REPOSITORY TYPES
// --------------------------------------------------

export interface Repository {
  id: string;
  name: string;
  url: string;
  provider?: string;
  branch?: string;
  status?: string;
  createdAt?: string;
  lastScanAt?: string;
}

export interface CreateRepositoryRequest {
  name: string;
  url: string;
  provider?: string;
  branch?: string;
}

// --------------------------------------------------
// REPOSITORY API
// --------------------------------------------------

export async function getRepositories(): Promise<Repository[]> {
  const response = await api.get<Repository[]>("/repositories");
  return response.data;
}

export async function getRepository(
  id: string
): Promise<Repository> {
  const response = await api.get<Repository>(
    `/repositories/${encodeURIComponent(id)}`
  );

  return response.data;
}

export async function createRepository(
  payload: CreateRepositoryRequest
): Promise<Repository> {
  const response = await api.post<Repository>(
    "/repositories",
    payload
  );

  return response.data;
}

export async function deleteRepository(
  id: string
): Promise<void> {
  await api.delete(`/repositories/${encodeURIComponent(id)}`);
}

// --------------------------------------------------
// SCAN TYPES
// --------------------------------------------------

export type ScanStatus =
  | "Queued"
  | "Running"
  | "Completed"
  | "Failed"
  | string;

export interface ScanFinding {
  title: string;
  description?: string;
  severity: string;
  filePath?: string;
  lineNumber?: number;
  recommendation?: string;
  ruleId: string;

  // Additional scanner metadata
  category?: "Vulnerability" | "Secret" | "Misconfiguration" | string;
  packageName?: string;
  installedVersion?: string;
  fixedVersion?: string;
  target?: string;
}

export interface Scan {
  id: string;
  repositoryId?: string;
  repositoryName?: string;
  repositoryUrl?: string;
  status: ScanStatus;
  findingsCount?: number;
  criticalCount?: number;
  highCount?: number;
  mediumCount?: number;
  lowCount?: number;
  createdAt?: string;
  completedAt?: string;
  findings?: ScanFinding[];
  errorMessage?: string;
}

// --------------------------------------------------
// EXISTING SCAN API
// --------------------------------------------------

export async function getScans(): Promise<Scan[]> {
  const response = await api.get<Scan[]>("/scans");
  return response.data;
}

export async function getScan(id: string): Promise<Scan> {
  const response = await api.get<Scan>(
    `/scans/${encodeURIComponent(id)}`
  );

  return response.data;
}

export async function startScan(
  repositoryId: string
): Promise<Scan> {
  const response = await api.post<Scan>(
    `/repositories/${encodeURIComponent(repositoryId)}/scan`
  );

  return response.data;
}

// --------------------------------------------------
// REAL TRIVY SCANNER TYPES
// --------------------------------------------------

export interface TrivyVulnerability {
  VulnerabilityID?: string;
  PkgName?: string;
  InstalledVersion?: string;
  FixedVersion?: string;
  Severity?: string;
  Title?: string;
  Description?: string;
}

export interface TrivyMisconfiguration {
  ID?: string;
  Title?: string;
  Description?: string;
  Severity?: string;
  Resolution?: string;
}

export interface TrivySecret {
  RuleID?: string;
  Title?: string;
  Severity?: string;
  Category?: string;
  StartLine?: number;
}

export interface TrivyResult {
  Target?: string;
  Type?: string;
  Vulnerabilities?: TrivyVulnerability[];
  Misconfigurations?: TrivyMisconfiguration[];
  Secrets?: TrivySecret[];
}

export interface TrivyReport {
  Results?: TrivyResult[];
}

export interface RealScanRequest {
  repositoryUrl: string;
  branch?: string;
}

export interface RealScanResponse {
  status: string;
  repositoryUrl: string;
  report: TrivyReport;
}

// --------------------------------------------------
// REAL TRIVY SCANNER API
// --------------------------------------------------

/**
 * Runs the temporary synchronous scanner endpoint.
 *
 * Requires POST /api/scanner-test on the ASP.NET Core backend.
 * This endpoint currently returns a Trivy report but does not
 * automatically save the results to MongoDB.
 */
export async function scanGitHubRepository(
  payload: RealScanRequest
): Promise<RealScanResponse> {
  const response = await api.post<RealScanResponse>(
    "/scanner-test",
    payload,
    {
      // Allow time for Git checkout and a real Trivy scan.
      timeout: 330_000,
    }
  );

  return response.data;
}
