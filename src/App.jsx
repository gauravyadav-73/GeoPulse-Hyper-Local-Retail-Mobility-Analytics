import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

const Dashboard = lazy(() => import("./pages/Dashboard.jsx"));
const DataPreview = lazy(() => import("./pages/DataPreview.jsx"));
const DataUpload = lazy(() => import("./pages/DataUpload.jsx"));
const DataCleaning = lazy(() => import("./pages/DataCleaning.jsx"));
const DataValidation = lazy(() => import("./pages/DataValidation.jsx"));
const DataAnalysis = lazy(() => import("./pages/DataAnalysis.jsx"));
const Login = lazy(() => import("./pages/Login.jsx"));
const Signup = lazy(() => import("./pages/Signup.jsx"));
const MobilityAnalysis = lazy(() => import("./pages/MobilityAnalysis.jsx"));
const RetailInsights = lazy(() => import("./pages/RetailInsights.jsx"));
const Visualizations = lazy(() => import("./pages/Visualizations.jsx"));
const Reports = lazy(() => import("./pages/Reports.jsx"));
const Profile = lazy(() => import("./pages/Profile.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<main className="app-loading" role="status">Loading GeoPulse...</main>}>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/data-upload" element={<DataUpload />} />
          <Route path="/data-preview" element={<DataPreview />} />
          <Route path="/data-cleaning" element={<DataCleaning />} />
          <Route path="/data-validation" element={<DataValidation />} />
          <Route path="/data-analysis" element={<DataAnalysis />} />
          <Route path="/mobility-analysis" element={<MobilityAnalysis />} />
          <Route path="/retail-insights" element={<RetailInsights />} />
          <Route path="/visualizations" element={<Visualizations />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
