import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import { DashboardProvider } from "./context/DashboardContext";
import Dashboard from "./pages/Dashboard";
import Cashier from "./pages/Cashier";
import Inventory from "./pages/Inventory";
import MenuPage from "./pages/MenuPage";
import Transactions from "./pages/Transactions";
import Staff from "./pages/Staff";

export default function App() {
  return (
    <DashboardProvider>
      <Router>
        <div className="flex min-h-screen bg-[#F8FAFC]">
          <Sidebar />
          <main className="flex-1 ml-64 min-h-screen">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/cashier" element={<Cashier />} />
              <Route path="/inventory" element={<Inventory />} />
              <Route path="/menu" element={<MenuPage />} />
              <Route path="/transactions" element={<Transactions />} />
              <Route path="/staff" element={<Staff />} />
            </Routes>
          </main>
        </div>
      </Router>
    </DashboardProvider>
  );
}
