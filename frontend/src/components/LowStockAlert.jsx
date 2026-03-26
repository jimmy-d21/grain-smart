import React from "react";

const LowStockAlert = ({ items }) => (
  <div className="bg-white rounded-xl border border-red-500 overflow-hidden shadow-sm p-4 mt-6">
    <h3 className="text-xs font-bold text-red-600 mb-4 px-2 uppercase tracking-wider">
      Low Stock Alerts
    </h3>
    <div className="space-y-2">
      {items.map((item, i) => (
        <div
          key={i}
          className="bg-[#FAEAEA] rounded flex justify-between items-center p-3 px-4"
        >
          <div>
            <p className="text-xs font-bold text-slate-800">{item.name}</p>
            <p className="text-[10px] text-slate-500 mt-0.5">{item.cat}</p>
          </div>
          <div className="text-right">
            <p className="text-xs font-bold text-red-600">{item.qty}</p>
            <p className="text-[9px] text-slate-500 mt-1 font-medium">
              {item.limit}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default LowStockAlert;
