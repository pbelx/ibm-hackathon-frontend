import React from 'react';
import TechCard from './TechCard';
import { AlertCircle, CheckCircle, Clock } from 'lucide-react';

function UITrigger({ trigger, techCard, metadata }) {
  if (!trigger) return null;

  const triggerLower = trigger.toLowerCase();

  // Tech card display
  if (triggerLower.includes('tech') || triggerLower.includes('assign')) {
    return <TechCard data={techCard} />;
  }

  // Quote display
  if (triggerLower.includes('quote')) {
    return (
      <div className="bg-green-50 border-2 border-green-300 rounded-lg p-4 mt-2">
        <div className="flex items-center gap-2 mb-3">
          <CheckCircle className="w-5 h-5 text-green-600" />
          <h4 className="font-bold text-green-900">Service Quote</h4>
        </div>
        {metadata && (
          <div className="space-y-2 bg-white p-3 rounded border border-green-200">
            {metadata.quote_min && metadata.quote_max && (
              <div className="flex justify-between items-center">
                <span className="text-gray-700">Estimated Cost:</span>
                <span className="text-lg font-bold text-green-600">
                  ${metadata.quote_min} - ${metadata.quote_max}
                </span>
              </div>
            )}
            {metadata.currency && (
              <div className="text-xs text-gray-600 text-right">
                Currency: {metadata.currency}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // Territory/Zone display
  if (triggerLower.includes('territory') || triggerLower.includes('zone')) {
    return (
      <div className="bg-purple-50 border-2 border-purple-300 rounded-lg p-4 mt-2">
        <div className="flex items-center gap-2 mb-3">
          <AlertCircle className="w-5 h-5 text-purple-600" />
          <h4 className="font-bold text-purple-900">Territory Information</h4>
        </div>
        {metadata && (
          <div className="space-y-2 bg-white p-3 rounded border border-purple-200">
            {metadata.territory_code && (
              <div className="flex justify-between">
                <span className="text-gray-700 font-medium">Territory:</span>
                <span className="font-mono font-bold text-purple-600">
                  {metadata.territory_code}
                </span>
              </div>
            )}
            {metadata.zone_id && (
              <div className="flex justify-between">
                <span className="text-gray-700 font-medium">Zone:</span>
                <span className="font-mono font-bold text-purple-600">
                  {metadata.zone_id}
                </span>
              </div>
            )}
            {metadata.service_tier && (
              <div className="flex justify-between">
                <span className="text-gray-700 font-medium">Service Tier:</span>
                <span className="capitalize font-semibold text-purple-600">
                  {metadata.service_tier}
                </span>
              </div>
            )}
            {metadata.multiplier && (
              <div className="flex justify-between">
                <span className="text-gray-700 font-medium">Multiplier:</span>
                <span className="font-bold text-purple-600">
                  {(metadata.multiplier * 100).toFixed(0)}%
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // Triage display
  if (triggerLower.includes('triage')) {
    return (
      <div className="bg-amber-50 border-2 border-amber-300 rounded-lg p-4 mt-2">
        <div className="flex items-center gap-2 mb-3">
          <Clock className="w-5 h-5 text-amber-600" />
          <h4 className="font-bold text-amber-900">Request Triage</h4>
        </div>
        {metadata && (
          <div className="space-y-2 bg-white p-3 rounded border border-amber-200">
            {metadata.intent && (
              <div className="flex justify-between">
                <span className="text-gray-700 font-medium">Intent:</span>
                <span className="capitalize font-semibold text-amber-600">
                  {metadata.intent}
                </span>
              </div>
            )}
            {metadata.priority && (
              <div className="flex justify-between">
                <span className="text-gray-700 font-medium">Priority:</span>
                <span
                  className={`capitalize font-bold px-2 py-1 rounded text-xs ${
                    metadata.priority === 'high'
                      ? 'bg-red-100 text-red-700'
                      : metadata.priority === 'medium'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-green-100 text-green-700'
                  }`}
                >
                  {metadata.priority}
                </span>
              </div>
            )}
            {metadata.revenue_tier && (
              <div className="flex justify-between">
                <span className="text-gray-700 font-medium">Revenue Tier:</span>
                <span className="capitalize font-semibold text-amber-600">
                  {metadata.revenue_tier}
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // Default: Show metadata if present
  if (metadata && Object.keys(metadata).length > 0) {
    return (
      <div className="bg-indigo-50 border-2 border-indigo-300 rounded-lg p-4 mt-2">
        <h4 className="font-bold text-indigo-900 mb-2">UI Trigger: {trigger}</h4>
        <div className="bg-white p-2 rounded border border-indigo-200 text-xs overflow-auto max-h-48">
          <pre>{JSON.stringify(metadata, null, 2)}</pre>
        </div>
      </div>
    );
  }

  return null;
}

export default UITrigger;
