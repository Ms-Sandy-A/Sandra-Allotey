import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import { ToastContainer, toast } from "react-toastify";
// import Settings from "./pages/Settings";
import ProtectedRoute from "./components/ProtectedRoute";
import SettingsPage from "./pages/Settings";

const App = () => {
  return (
    <div>
      <ToastContainer />

      {/* <Navbar /> */}
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Login />} />
        {/* <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        /> */}

        <Route
          path="/settings"
          element={
            // <ProtectedRoute>
              <SettingsPage />
            // </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
};

export default App;
