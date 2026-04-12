
import React, { useState } from 'react';
import { X, Calendar, DollarSign, Tag, CreditCard, AlignLeft } from 'lucide-react';
import { AutoClassifyButton } from './AutoClassifyButton';
import { ReceiptUpload } from './ReceiptUpload';

export function TransactionForm({ onClose, onSubmit, initialData = null }) {
  const [formData, setFormData] = useState(initialData || {
    amount: '',
    type: 'expense',
    category: '',
    date: new Date().toISOString().split('T')[0],
    paymentMethod: '',
    description: '',
    merchant: '',
    receipt: null,
   
  });

  const [isAutoClassified, setIsAutoClassified] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === 'category') setIsAutoClassified(false);
  };

  const handleAutoClassify = (category) => {
    setFormData((prev) => ({ ...prev, category }));
    setIsAutoClassified(true);
  };


  const handleReceiptChange = (base64) => {
    setFormData((prev) => ({ ...prev, receipt: base64 }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      title: formData.merchant,
      amount: Math.abs(Number(formData.amount)),
      type: formData.type,
      category: formData.category,
      payment_method: formData.paymentMethod,
      description: formData.description,
      date: new Date(formData.date).toISOString(),
      receipt: formData.receipt || null
    });
  };

  return (
    <div className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center sticky top-0 bg-white z-10">
          <h2 className="text-xl font-bold text-slate-900">
            {initialData ? 'Edit Transaction' : 'New Transaction'}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Type Selection */}
          <div className="flex p-1 bg-slate-100 rounded-xl">
            {['expense', 'income'].map((type) =>
              <button
                key={type}
                type="button"
                onClick={() => setFormData((prev) => ({ ...prev, type }))}
                className={`flex-1 py-2.5 text-sm font-bold rounded-lg capitalize transition-all ${formData.type === type ?
                  'bg-white text-slate-900 shadow-sm' :
                  'text-slate-500 hover:text-slate-700'}`
                }>

                {type}
              </button>
            )}
          </div>

          {/* Amount */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Amount</label>
            <div className="relative">

              <span className="absolute left-3.5 top-3.5 text-sm font-bold text-slate-400">Rs.</span>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-mint-500 focus:ring-2 focus:ring-mint-200 transition-all outline-none font-bold text-lg text-slate-900 placeholder:text-slate-300"
                placeholder="0.00"
                required
                step="0.01" />

            </div>
          </div>

          {/* Merchant/Description */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Merchant / Title</label>
            <div className="relative">
              <AlignLeft className="absolute left-3.5 top-3.5 w-5 h-5 text-slate-400" />
              <input
                type="text"
                name="merchant"
                value={formData.merchant}
                onChange={handleChange}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-mint-500 focus:ring-2 focus:ring-mint-200 transition-all outline-none font-medium text-slate-800"
                placeholder="e.g. Starbucks"
                required />

            </div>
          </div>

          {/* Category with Auto-Classify */}
          <div>
            <label className="block text-xs font-bold text-slate-700">Category</label>

            <AutoClassifyButton
              onClassify={handleAutoClassify}
              title={formData.merchant}
              description={formData.description}
            />
            <div className="relative">
              <Tag className="absolute left-3.5 top-3.5 w-5 h-5 text-slate-400" />
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={`w-full pl-11 pr-4 py-3 rounded-xl border transition-all outline-none font-medium appearance-none ${isAutoClassified ?
                  'border-indigo-200 bg-indigo-50/50 text-indigo-900 focus:border-indigo-500 focus:ring-indigo-200' :
                  'border-slate-200 text-slate-800 focus:border-mint-500 focus:ring-mint-200'}`
                }
                required>

                <option value="">Select Category</option>
                <option value="food and dining">Food & Dining</option>
                <option value="shopping">Shopping</option>
                <option value="transport">Transport</option>
                <option value="utilities">Utilities</option>
                <option value="bills">Bills</option>
                <option value="entertainment">Entertainment</option>
                <option value="medicine">medicine</option>
                <option value="other">other</option>
                <option value="income">Income</option>

              </select>
              {isAutoClassified &&
                <span className="absolute right-3 top-3.5 text-[10px] font-bold text-indigo-500 bg-indigo-100 px-2 py-0.5 rounded-full">
                  Suggested by AI ✨
                </span>
              }
            </div>
          </div>
          <div className="flex flex-col space-y-2">
            <label htmlFor="description" className="text-sm font-medium text-gray-700">
              Description
            </label>

            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              placeholder="e.g., Dinner at Starbucks..."
              className="w-full px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 ease-in-out placeholder-gray-400 resize-y"
            ></textarea>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Date</label>
              <div className="relative">
                <Calendar className="absolute left-3.5 top-3.5 w-5 h-5 text-slate-400" />
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-mint-500 focus:ring-2 focus:ring-mint-200 transition-all outline-none font-medium text-slate-800"
                  required />

              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Payment Method</label>
              <div className="relative">
                <CreditCard className="absolute left-3.5 top-3.5 w-5 h-5 text-slate-400" />
                <select
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleChange}
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:border-mint-500 focus:ring-2 focus:ring-mint-200 transition-all outline-none font-medium text-slate-800 appearance-none"
                  required>

                  <option value="">Select Method</option>
                  <option value="cash">Cash</option>
                  <option value="card">Credit/Debit Card</option>
                  <option value="Bank transfer">Bank Transfer</option>
                </select>
              </div>
            </div>
          </div>

          <ReceiptUpload onChange={handleReceiptChange} />

          <div className="pt-4">
            <button
              type="submit"
              className="w-full py-3.5 bg-slate-900 text-white rounded-xl font-bold shadow-lg hover:bg-slate-800 hover:shadow-xl transition-all active:scale-95">

              {initialData ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>);

}
