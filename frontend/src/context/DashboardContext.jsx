import React, { createContext, useContext, useState, useEffect } from "react";
import { dummydashboard } from "../data/dummyData";

const DashboardContext = createContext();

export const DashboardProvider = ({ children }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Simulated Fetch Function
  const fetchDashboardData = async () => {
    setLoading(true);
    // Simulate API delay
    setTimeout(() => {
      setData(dummydashboard);
      setLoading(false);
    }, 500);
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <DashboardContext.Provider
      value={{ data, loading, refreshData: fetchDashboardData }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => useContext(DashboardContext);
