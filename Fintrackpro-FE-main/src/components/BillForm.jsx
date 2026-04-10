import React, { useState, useRef } from 'react';
import { X, Calendar, DollarSign, FileText, Repeat, Camera } from 'lucide-react';

export function BillForm({ onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    amount: '',
    due_Date: '',
    recurrence: 'monthly',
  });
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const fileInputRef = useRef(null);

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPhotoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result;
        // Only use valid image data URLs to prevent XSS
        if (typeof result === 'string' && result.startsWith('data:image/')) {
          setPhotoPreview(result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(
      {
        name: formData.name,
        amount: Number(formData.amount),
        due_date: new Date(formData.due_Date).toISOString(),
        recurrence: formData.recurrence,
      },
      photoFile
    );
  };

  return (
    <div className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-900">Add New Bill</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Bill Name</label>
            <div className="relative">
              <FileText className="absolute left-3.5 top-3.5 w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-mint-500 focus:ring-2 focus:ring-mint-200 transition-all outline-none font-medium text-slate-800"
                placeholder="e.g. Netflix, Rent, Electric"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Amount</label>
            <div className="relative">

              <span className="absolute left-3.5 top-3.5 text-sm font-bold text-slate-400">Rs.</span>
              <input
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-mint-500 focus:ring-2 focus:ring-mint-200 transition-all outline-none font-bold text-lg text-slate-900"
                placeholder="0.00"
                required
                step="0.01"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Due Date</label>
            <div className="relative">
              <Calendar className="absolute left-3.5 top-3.5 w-5 h-5 text-slate-400" />
              <input
                type="date"
                value={formData.due_Date}
                onChange={(e) => setFormData({ ...formData, due_Date: e.target.value })}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-mint-500 focus:ring-2 focus:ring-mint-200 transition-all outline-none font-medium text-slate-800"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Recurrence</label>
            <div className="relative">
              <Repeat className="absolute left-3.5 top-3.5 w-5 h-5 text-slate-400" />
              <select
                value={formData.recurrence}
                onChange={(e) => setFormData({ ...formData, recurrence: e.target.value })}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-mint-500 focus:ring-2 focus:ring-mint-200 transition-all outline-none font-medium text-slate-800 appearance-none"
              >
                <option value="monthly">Monthly</option>
                <option value="one-time">One-time</option>
                <option value="weekly">Weekly</option>
                <option value="yearly">Yearly</option>
              </select>
            </div>
          </div>

          {/* Bill Photo Upload */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Bill Photo <span className="text-slate-400 font-normal">(optional)</span>
            </label>
            <div
              onClick={() => fileInputRef.current?.click()}
              className="cursor-pointer border-2 border-dashed border-slate-200 rounded-xl p-4 flex items-center gap-3 hover:border-mint-400 hover:bg-mint-50 transition-all"
            >
              <Camera className="w-5 h-5 text-slate-400" />
              <span className="text-sm text-slate-500 font-medium">
                {photoFile ? photoFile.name : 'Tap to upload bill photo'}
              </span>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="hidden"
              />
            </div>
            {photoPreview && (
              <img
                src={photoPreview}
                alt="Bill preview"
                className="mt-2 w-full h-32 object-cover rounded-xl border border-slate-100"
              />
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-slate-900 text-white rounded-xl font-bold shadow-lg hover:bg-slate-800 hover:shadow-xl transition-all active:scale-95"
          >
            Add Bill Reminder
          </button>
        </form>
      </div>
    </div>
  );
}
