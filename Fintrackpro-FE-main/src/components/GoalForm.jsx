
import React, { useState } from 'react';
import { X, Target, Calendar, DollarSign, Smile } from 'lucide-react';

export function GoalForm({ onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    target: '',
    deadline: '',
    icon: '🎯',
    color: 'mint'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      name: formData.name,
      target_amount: Number(formData.target),       //  target → target_amount
      deadline: new Date(formData.deadline).toISOString(),  //  date → full ISO datetime
    });
  };

  const icons = ['🎯', '🏠', '🚗', '✈️', '💻', '💍', '🎓', '👶'];
  const colors = ['mint', 'coral', 'blue', 'yellow'];

  return (
    <div className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-900">New Savings Goal</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Goal Name</label>
            <div className="relative">
              <Target className="absolute left-3.5 top-3.5 w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-mint-500 focus:ring-2 focus:ring-mint-200 transition-all outline-none font-medium text-slate-800"
                placeholder="e.g. Dream Vacation"
                required />

            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Target Amount</label>
            <div className="relative">
              <span className="absolute left-3.5 top-3.5 text-sm font-bold text-slate-400">Rs.</span>
              <input
                type="number"
                value={formData.target}
                onChange={(e) => setFormData({ ...formData, target: e.target.value })}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-mint-500 focus:ring-2 focus:ring-mint-200 transition-all outline-none font-medium text-slate-800"
                placeholder="5000"
                required />

            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Target Date</label>
            <div className="relative">
              <Calendar className="absolute left-3.5 top-3.5 w-5 h-5 text-slate-400" />
              <input
                type="date"
                value={formData.deadline}
                onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-mint-500 focus:ring-2 focus:ring-mint-200 transition-all outline-none font-medium text-slate-800"
                required />

            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2">Choose Icon</label>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {icons.map((icon) =>
                <button
                  key={icon}
                  type="button"
                  onClick={() => setFormData({ ...formData, icon })}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl transition-all ${formData.icon === icon ?
                      'bg-mint-100 border-2 border-mint-500 scale-110' :
                      'bg-slate-50 border border-slate-100 hover:bg-slate-100'}`
                  }>

                  {icon}
                </button>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-slate-900 text-white rounded-xl font-bold shadow-lg hover:bg-slate-800 hover:shadow-xl transition-all active:scale-95">

            Create Goal
          </button>
        </form>
      </div>
    </div>);

}