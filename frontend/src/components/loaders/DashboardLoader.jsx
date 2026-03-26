// src/components/loaders/DashboardLoader.jsx
import React from "react";
import Skeleton from "./Skeleton";

const DashboardLoader = () => {
  return (
    <div className="p-6 bg-[#F8FAFC] min-h-screen">
      {/* Header Skeleton */}
      <header className="mb-6">
        <Skeleton className="h-8 w-64 mb-2" />
        <Skeleton className="h-3 w-48" />
      </header>

      {/* Stats Grid Skeleton (4 Columns) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-xl border border-stone-100 shadow-sm"
          >
            <div className="flex justify-between items-start mb-4">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-5 w-5 rounded-full" />
            </div>
            <Skeleton className="h-8 w-32 mb-2" />
            <Skeleton className="h-3 w-20" />
          </div>
        ))}
      </div>

      {/* Charts Row Skeleton (2:1 Ratio) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Sales Chart Skeleton */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-stone-100 shadow-sm h-[420px]">
          <Skeleton className="h-5 w-40 mb-8" />
          <div className="space-y-4">
            <Skeleton className="h-64 w-full rounded-lg" />
            <div className="flex justify-center gap-4">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-3 w-20" />
            </div>
          </div>
        </div>

        {/* Pie Chart Skeleton */}
        <div className="lg:col-span-1 bg-white p-6 rounded-xl border border-stone-100 shadow-sm h-[420px]">
          <Skeleton className="h-5 w-40 mb-8" />
          <div className="flex flex-col items-center justify-center h-full pb-10">
            <Skeleton className="h-48 w-48 rounded-full" />
            <div className="mt-8 space-y-2 w-full">
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-3 w-3/4" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Table Skeleton */}
      <div className="grid grid-cols-1 gap-6">
        <div className="bg-white p-6 rounded-xl border border-stone-100 shadow-sm">
          <Skeleton className="h-6 w-48 mb-6" />
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardLoader;
