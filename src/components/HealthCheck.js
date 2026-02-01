import React from 'react';
import { CheckCircle, AlertCircle } from 'lucide-react';

function HealthCheck({ status, apiUrl }) {
  if (status === null) {
    return (
      <div className="flex items-center gap-2 text-gray-600">
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" />
        <span className="text-sm">Checking...</span>
      </div>
    );
  }

  return (
    <div
      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm ${
        status
          ? 'bg-green-50 text-green-700'
          : 'bg-red-50 text-red-700'
      }`}
    >
      {status ? (
        <>
          <CheckCircle className="w-4 h-4" />
          <span>Backend Online</span>
        </>
      ) : (
        <>
          <AlertCircle className="w-4 h-4" />
          <span>Backend Offline</span>
        </>
      )}
    </div>
  );
}

export default HealthCheck;
