import React from "react";

const Loading = () => {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-12 h-12 border-4 border-gray-300 rounded-full border-t-emerald-700 animate-spin"></div>
    </div>
  );
};

export default Loading;
