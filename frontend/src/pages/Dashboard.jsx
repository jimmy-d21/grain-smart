// src/pages/Dashboard.jsx
import React from "react";
import { useDashboard } from "../context/DashboardContext";
import DashboardLoader from "../components/loaders/DashboardLoader";
import StatCard from "../components/StatCard";
import SalesChart from "../components/SalesChart";
import CategoryPie from "../components/CategoryPie";
import BestSellersBar from "../components/BestSellersBar";
import LowStockAlert from "../components/LowStockAlert";

const Dashboard = () => {
  const { data, loading } = useDashboard();

  // Show the high-fidelity skeleton while loading
  if (loading || !data) {
    return <DashboardLoader />;
  }

  return (
    <div className="p-6 bg-[#F8FAFC] min-h-screen font-sans">
      <header className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Manager Dashboard</h2>
        <p className="text-xs text-slate-500 mt-1">
          Overview of store performance and metrics
        </p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {data.stats.map((s, i) => (
          <StatCard key={i} {...s} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2 h-full">
          <SalesChart peakHours={data.peakHours} />
        </div>
        <div className="lg:col-span-1 h-full">
          <CategoryPie data={data.categories} />
        </div>
      </div>

      {/* Inventory & Details Section */}
      <div className="grid grid-cols-1 gap-6">
        <BestSellersBar data={data.bestSellers} />
        <LowStockAlert items={data.lowStock} />
      </div>
    </div>
  );
};

export default Dashboard;
