import React, { useState } from 'react';
import { Sparkles, Loader2, Check } from 'lucide-react';
import api from '../api/axios';

export function AutoClassifyButton({ onClassify, title = '', description = '' }) {
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  const handleClick = async () => {
    if (!title && !description) {
      alert('Please enter a Merchant/Title or Description first.');
      return;
    }

    setStatus('loading');
    try {
      
      const response = await api.post('/api/ai/classify', {
        title: title,
        description: description,
      });

      const suggestedCategory = response.data.predicted_category;
      onClassify(suggestedCategory);
      setStatus('success');

      // Reset after showing success
      setTimeout(() => setStatus('idle'), 2000);
    } catch (err) {
      console.error('Auto-classify failed:', err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 2000);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={status === 'loading'}
      className={`
        flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all
        ${status === 'success'
          ? 'bg-mint-100 text-mint-700'
          : status === 'error'
          ? 'bg-red-100 text-red-600'
          : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'}
      `}
    >
      {status === 'loading' ? (
        <><Loader2 className="w-3 h-3 animate-spin" /> Analyzing...</>
      ) : status === 'success' ? (
        <><Check className="w-3 h-3" /> Classified!</>
      ) : status === 'error' ? (
        <>⚠ Failed</>
      ) : (
        <><Sparkles className="w-3 h-3" /> Auto-Classify</>
      )}
    </button>
  );
}