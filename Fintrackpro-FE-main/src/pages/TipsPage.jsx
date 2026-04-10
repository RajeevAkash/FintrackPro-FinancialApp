import React, { useState, useEffect } from 'react';
import { Sparkles, X, ThumbsUp, Loader2 } from 'lucide-react';
import api from '../api/axios';

export function TipsPage() {
  const [tips, setTips] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTips = async () => {
      setIsLoading(true);
      setError(null);

      try {
        //  Step 1 — Check localStorage cache
        const cached = localStorage.getItem('ai_tips_cache');
        if (cached) {
          const { tips: cachedTips, savedAt } = JSON.parse(cached);
          const ageInHours = (Date.now() - savedAt) / (1000 * 60 * 60);

          if (ageInHours < 12 && cachedTips.length > 0) {
            console.log(`Using cached tips (age: ${ageInHours.toFixed(1)} hours)`);
            setTips(cachedTips);
            setIsLoading(false);
            return;  //  Stop here — no API call needed
          }
        }

        //  Step 2 — Cache missing or expired — call API
        console.log('Fetching fresh tips from Gemini...');
        const response = await api.get('/api/ai/tips');
        const data = response.data;
        const tipsArray = Array.isArray(data) ? data : data?.tips || [];

        //  Step 3 — Save to localStorage with timestamp
        localStorage.setItem('ai_tips_cache', JSON.stringify({
          tips: tipsArray,
          savedAt: Date.now(),
        }));
        console.log('Tips saved to localStorage cache');

        setTips(tipsArray);
      } catch (err) {
        // Step 4 — API failed — try to use expired cache as fallback
        const cached = localStorage.getItem('ai_tips_cache');
        if (cached) {
          const { tips: cachedTips } = JSON.parse(cached);
          console.log('API failed — using expired cache as fallback');
          setTips(cachedTips);
        } else {
          setError(err.response?.data?.detail || 'Failed to load tips.');
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchTips();
  }, []);

 

return (
  <div className="space-y-6 pb-24 md:pb-8">
    <div className="flex justify-between items-center">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Coach Fin Insights</h1>
        <p className="text-slate-500 font-medium">Personalized tips to help you save</p>
      </div>
    </div>

    {isLoading ? (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-slate-400" />
      </div>
    ) : error ? (
      <div className="p-4 bg-coral-50 text-coral-600 rounded-xl border border-coral-100 text-sm font-medium">
        {error}
      </div>
    ) : tips.length === 0 ? (
      <div className="bg-white rounded-2xl p-12 shadow-soft border border-slate-100 text-center">
        <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <Sparkles className="w-8 h-8 text-indigo-300" />
        </div>
        <p className="text-slate-500 font-medium">No tips available yet.</p>
        <p className="text-slate-400 text-sm mt-1">Add more transactions to get personalized insights!</p>
      </div>
    ) : (
      <div className="grid gap-4">
        {tips.map((tip) => (
          <div
            key={tip.id}
            className="bg-gradient-to-br from-white to-slate-50 p-6 rounded-2xl border border-slate-100 shadow-soft relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full -mr-10 -mt-10 opacity-50 blur-2xl group-hover:bg-indigo-100 transition-colors"></div>

            <div className="relative z-10">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">
                    {tip.priority} Tip
                  </span>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors">
                    <ThumbsUp className="w-4 h-4" />
                  </button>
                  <button className="p-2 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <h3 className="text-lg font-bold text-slate-900 mb-2">{tip.title}</h3>
              <p className="text-slate-600 leading-relaxed">{tip.description}</p>
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);
}
