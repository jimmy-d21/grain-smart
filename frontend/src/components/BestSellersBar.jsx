import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const BestSellersBar = ({ data }) => (
  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
    <h3 className="text-xs font-semibold text-slate-700 mb-6 uppercase tracking-wider">
      Best Selling Items - Today
    </h3>
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barGap={0}>
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#e2e8f0"
          />
          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 10, fill: "#64748b" }}
            dy={10}
          />
          <YAxis
            yAxisId="left"
            orientation="left"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 10, fill: "#64748b" }}
            dx={-10}
          />
          <YAxis
            yAxisId="right"
            orientation="right"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 10, fill: "#64748b" }}
            dx={10}
          />
          <Tooltip cursor={{ fill: "#f1f5f9" }} />
          <Legend
            iconType="square"
            wrapperStyle={{ fontSize: "11px", paddingTop: "20px" }}
          />
          <Bar
            yAxisId="left"
            dataKey="qty"
            name="Quantity Sold"
            fill="#2D4A3E"
            barSize={50}
          />
          <Bar
            yAxisId="right"
            dataKey="revenue"
            name="Revenue (₱)"
            fill="#8B6B4F"
            barSize={50}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export default BestSellersBar;
