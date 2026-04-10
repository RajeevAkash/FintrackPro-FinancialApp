import React, { useState, useEffect } from 'react';
import { ForecastChart } from '../components/ForecastChart';
import { AlertTriangle, CheckCircle, TrendingUp, Loader2 } from 'lucide-react';
import api from '../api/axios';

export function BudgetPage() {
  const [forecastData, setForecastData] = useState(null);   // labels, actual, forecast
  const [statusData, setStatusData] = useState(null);       // budget_status, risk_level, etc.
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        const [forecastRes, statusRes] = await Promise.allSettled([
          api.get('/api/analytics/forecast'),   //  correct URL
          api.get('/api/analytics/status'),     //  correct URL
        ]);

        if (forecastRes.status === 'fulfilled') {
          setForecastData(forecastRes.value.data);
        }
        if (statusRes.status === 'fulfilled') {
          setStatusData(statusRes.value.data);
        }
        if (forecastRes.status === 'rejected' && statusRes.status === 'rejected') {
          setError('Failed to load budget forecast.');
        }
      } catch (err) {
        setError(err.response?.data?.detail || 'Failed to load budget forecast.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  //  correct field: predicted_month_end_spending from /status
  const predictedEOM = statusData?.predicted_month_end_spending
    ? `Rs. ${Number(statusData.predicted_month_end_spending).toLocaleString('en-LK', { minimumFractionDigits: 2 })}`
    : '—';

  return (
    <div className="space-y-6 pb-24 md:pb-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Budget & Forecast</h1>
          <p className="text-slate-500 font-medium">AI-powered spending predictions</p>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-coral-50 text-coral-600 rounded-xl border border-coral-100 text-sm font-medium">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-soft">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-mint-100 rounded-lg text-mint-600">
              <CheckCircle className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-700">Budget Status</h3>
          </div>
          {/* correct field: budget_status */}
          <p className="text-2xl font-extrabold text-slate-900">
            {statusData?.budget_status || 'On Track'}
          </p>
          <p className="text-sm text-slate-500 mt-1">
            {statusData
              ? `${statusData.days_elapsed} days elapsed, ${statusData.days_remaining} remaining`
              : "You're making good progress this month"}
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-soft">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-yellow-100 rounded-lg text-yellow-600">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-700">Risk Level</h3>
          </div>
          {/*  correct field: risk_level */}
          <p className="text-2xl font-extrabold text-slate-900">
            {statusData?.risk_level || 'Low Risk'}
          </p>
          <p className="text-sm text-slate-500 mt-1">
            {statusData
              ? `Avg Rs. ${statusData.average_daily_spending?.toLocaleString('en-LK', { minimumFractionDigits: 2 })}/day`
              : 'No major overspending detected'}
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-soft">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-700">Predicted EOM</h3>
          </div>
          <p className="text-2xl font-extrabold text-slate-900">{predictedEOM}</p>
          <p className="text-sm text-slate-500 mt-1">Estimated total spend by month end</p>
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-slate-400" />
        </div>
      ) : (
        // correct field: pass full forecastData (has labels, actual, forecast)
        <ForecastChart data={forecastData} />
      )}

      {forecastData?.message && (
        <div className="bg-indigo-50 rounded-2xl p-6 border border-indigo-100">
          <h3 className="font-bold text-indigo-900 mb-2">AI Insight</h3>
          <p className="text-indigo-700 text-sm leading-relaxed">{forecastData.message}</p>
        </div>
      )}
    </div>
  );
}