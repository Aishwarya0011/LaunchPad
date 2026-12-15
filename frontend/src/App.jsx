import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Companies from "./pages/Companies";
import Applications from "./pages/Applications";
import Interviews from "./pages/Interviews";
import Analytics from "./pages/Analytics";
import Profile from "./pages/Profile";

function PrivateLayout() {
  return <ProtectedRoute><Layout /></ProtectedRoute>;
}

export default function App() {
  return <Routes>
    <Route path="/login" element={<Auth mode="login" />} />
    <Route path="/register" element={<Auth mode="register" />} />
    <Route element={<PrivateLayout />}>
      <Route index element={<Dashboard />} />
      <Route path="/companies" element={<Companies />} />
      <Route path="/applications" element={<Applications />} />
      <Route path="/interviews" element={<Interviews />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path="/profile" element={<Profile />} />
    </Route>
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>;
}
