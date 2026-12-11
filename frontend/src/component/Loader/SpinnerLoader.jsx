import React from "react";

const SpinnerLoader = () => {
  return (
    <div
      role="status"
      className="flex flex-col items-center justify-center gap-3 py-6"
    >
      <div className="w-12 h-12 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>

      <p className="text-sm text-gray-500 animate-pulse">
        AI is generating your questions...
      </p>
    </div>
  );
};

export default SpinnerLoader;