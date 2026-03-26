// src/components/loaders/Skeleton.jsx
import React from "react";

const Skeleton = ({ className }) => (
  <div className={`animate-pulse bg-slate-200 rounded-md ${className}`} />
);

export default Skeleton;
