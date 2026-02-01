import React, { useState } from 'react';
import { Send, Loader, AlertCircle, CheckCircle } from 'lucide-react';

function Skills({ apiUrl }) {
  const [selectedSkill, setSelectedSkill] = useState('triage');
  const [message, setMessage] = useState('');
  const [keywords, setKeywords] = useState('');
  const [entities, setEntities] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const skills = [
    {
      name: 'triage',
      label: 'Triage',
      endpoint: '/skill/triage',
      description: 'Analyze and categorize incoming service requests',
    },
    {
      name: 'territory',
      label: 'Resolve Territory',
      endpoint: '/skill/resolve_territory',
      description: 'Determine service territory and zone',
    },
    {
      name: 'assign',
      label: 'Assign Technician',
      endpoint: '/skill/assign_technician',
      description: 'Assign the best technician for the job',
    },
    {
      name: 'quote',
      label: 'Calculate Quote',
      endpoint: '/skill/calculate_quote',
      description: 'Calculate service quote and pricing',
    },
  ];

  const currentSkill = skills.find((s) => s.name === selectedSkill);

  const handleExecuteSkill = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const payload = {
        message,
      };

      if (keywords.trim()) {
        payload.nlu_keywords = keywords.split(',').map((k) => k.trim());
      }
      if (entities.trim()) {
        payload.nlu_entities = entities.split(',').map((e) => e.trim());
      }

      const response = await fetch(`${apiUrl}${currentSkill.endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`);
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Skill Selector and Form */}
      <div className="lg:col-span-2 space-y-6">
        {/* Skill Selection */}
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="font-semibold text-gray-900 mb-4">Select Skill</h3>
          <div className="grid grid-cols-2 gap-3">
            {skills.map((skill) => (
              <button
                key={skill.name}
                onClick={() => {
                  setSelectedSkill(skill.name);
                  setResult(null);
                  setError(null);
                }}
                className={`p-3 rounded-lg border-2 transition text-left ${
                  selectedSkill === skill.name
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
                <p className="font-medium text-sm text-gray-900">{skill.label}</p>
                <p className="text-xs text-gray-600 mt-1">{skill.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={handleExecuteSkill} className="bg-white rounded-lg shadow p-4">
          <h3 className="font-semibold text-gray-900 mb-4">
            {currentSkill?.label} Input
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Message *
              </label>
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Enter the service request message"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Keywords (comma-separated)
              </label>
              <input
                type="text"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                placeholder="e.g., urgent, repair, heating"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Entities (comma-separated)
              </label>
              <input
                type="text"
                value={entities}
                onChange={(e) => setEntities(e.target.value)}
                placeholder="e.g., HVAC, commercial, zone_1"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500"
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              disabled={loading || !message.trim()}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg transition flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader className="w-4 h-4 animate-spin" />
                  Executing...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Execute Skill
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {/* Result Panel */}
      <div className="lg:col-span-3 lg:col-span-1">
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="font-semibold text-gray-900 mb-4">Result</h3>

          {!result && !error && (
            <div className="text-center py-8 text-gray-500">
              <p className="text-sm">Execute a skill to see results</p>
            </div>
          )}

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg space-y-2">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-red-600" />
                <p className="font-medium text-red-900">Error</p>
              </div>
              <p className="text-red-800 text-sm">{error}</p>
            </div>
          )}

          {result && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg space-y-3">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <p className="font-medium text-green-900">Success</p>
              </div>

              <div className="space-y-3 bg-white p-3 rounded border border-green-200">
                {Object.entries(result).map(([key, value]) => (
                  <div key={key} className="pb-2 border-b border-gray-200 last:border-0">
                    <p className="text-xs text-gray-600 font-semibold uppercase">{key}</p>
                    <p className="text-sm text-gray-900 mt-1">
                      {typeof value === 'object' ? JSON.stringify(value, null, 2) : String(value)}
                    </p>
                  </div>
                ))}
              </div>

              <details className="text-xs">
                <summary className="cursor-pointer text-gray-600 hover:text-gray-900 font-medium">
                  View Raw JSON
                </summary>
                <pre className="mt-2 bg-gray-100 p-2 rounded text-xs overflow-auto max-h-40">
                  {JSON.stringify(result, null, 2)}
                </pre>
              </details>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Skills;
