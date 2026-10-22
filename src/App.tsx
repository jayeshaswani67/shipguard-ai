
import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import Dashboard from "./pages/Dashboard";
import Repositories from "./pages/Repositories";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ScanDetails from "./pages/ScanDetails";
import Settings from "./pages/Settings";
import RealScanner from "./pages/RealScanner";

function ProtectedRoute() {
  const token = localStorage.getItem("accessToken");

  return token ? <AppLayout /> : <Navigate to="/login" replace />;
}

export default function App() {
  return (

    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/repositories" element={<Repositories />} />
        <Route path="/scans/:id" element={<ScanDetails />} />
        <Route path="/settings" element={<Settings />} />
        <Route
          path="/scanner"
          element={

            <RealScanner />

          }
        />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
