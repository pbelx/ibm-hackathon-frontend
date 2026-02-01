import React, { useState, useEffect, useCallback } from 'react';
import { RefreshCw, AlertCircle } from 'lucide-react';

function Leads({ apiUrl }) {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${apiUrl}/leads`);
      if (!response.ok) {
        throw new Error('Failed to fetch leads');
      }
      const data = await response.json();
      setLeads(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
      setLeads([]);
    } finally {
      setLoading(false);
    }
  }, [apiUrl]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <RefreshCw className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">Leads</h2>
        <button
          onClick={fetchLeads}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition flex items-center gap-2"
        >
          <RefreshCw className="w-4 h-4" />
          Refresh
        </button>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-red-600" />
          <span className="text-red-800">{error}</span>
        </div>
      )}

      {leads.length === 0 && !error && (
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <p className="text-gray-500">No leads available</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {leads.map((lead, idx) => (
          <div key={idx} className="bg-white rounded-lg shadow p-4 hover:shadow-md transition">
            <div className="space-y-3">
              {/* Display lead properties */}
              {Object.entries(lead).map(([key, value]) => (
                <div key={key} className="border-b border-gray-100 pb-2 last:border-0 last:pb-0">
                  <p className="text-xs text-gray-600 font-medium uppercase">{key}</p>
                  <p className="text-sm text-gray-900 break-words">
                    {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {leads.length > 0 && (
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-blue-900 text-sm">
            Showing {leads.length} lead{leads.length !== 1 ? 's' : ''}
          </p>
        </div>
      )}
    </div>
  );
}

export default Leads;
