import React from "react";
import { DollarSign, ShoppingCart, TrendingUp, Box } from "lucide-react";

const StatCard = ({ title, value, sub, type }) => {
  const Icon =
    type === "currency"
      ? DollarSign
      : type === "number"
        ? ShoppingCart
        : type === "alert"
          ? Box
          : TrendingUp;
  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between h-28">
      <div className="flex justify-between items-start mb-4">
        <span className="text-xs text-slate-500 font-medium">{title}</span>
        <Icon
          size={16}
          className={
            type === "alert"
              ? "text-red-600"
              : type === "currency"
                ? "text-[#2D4A3E]"
                : "text-slate-400"
          }
        />
      </div>
      <div>
        <h4
          className={`text-2xl font-bold ${type === "alert" ? "text-red-600" : "text-green-800"}`}
        >
          {value}
        </h4>
        <p className="text-[10px] text-slate-400 mt-1">{sub}</p>
      </div>
    </div>
  );
};

export default StatCard;
