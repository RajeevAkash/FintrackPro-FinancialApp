import React, { useState } from 'react';
import { useBills } from '../hooks/useBills';
import { BillForm } from '../components/BillForm';
import { Calendar, CheckCircle, Plus, Trash2, Loader2 } from 'lucide-react';

export function BillsPage() {
  const { bills, addBill, markAsPaid, deleteBill, isLoading, error } = useBills();
  const [isFormOpen, setIsFormOpen] = useState(false);

  const getDaysDue = (dateStr) => {
    if (!dateStr) return null;  // ← guard against undefined/null

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const datePart = String(dateStr).split('T')[0];  // ← force to string first
    const [year, month, day] = datePart.split('-');
    const due = new Date(Number(year), Number(month) - 1, Number(day));

    const diffTime = due - today;
    const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const handleAddBill = async (billData, photoFile) => {
    try {
      await addBill(billData, photoFile);
      setIsFormOpen(false);
    } catch (err) {
      console.error('Failed to add bill:', err);
    }
  };

  const handleMarkAsPaid = async (id) => {
    try {
      await markAsPaid(id);
    } catch (err) {
      console.error('Failed to mark bill as paid:', err);
    }
  };

  const handleDeleteBill = async (id) => {
    if (!window.confirm('Are you sure you want to delete this bill?')) return;
    try {
      await deleteBill(id);
    } catch (err) {
      console.error('Failed to delete bill:', err);
    }
  };

  return (
    <div className="space-y-6 pb-24 md:pb-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Bill Reminders</h1>
          <p className="text-slate-500 font-medium">Never miss a payment again</p>
        </div>
        <button
          onClick={() => setIsFormOpen(true)}
          className="bg-slate-900 text-white px-4 py-2.5 rounded-xl font-bold shadow-lg hover:bg-slate-800 hover:shadow-xl transition-all active:scale-95 flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          <span className="hidden sm:inline">Add Bill</span>
        </button>
      </div>

      {error && (
        <div className="p-4 bg-coral-50 text-coral-600 rounded-xl border border-coral-100 text-sm font-medium">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-slate-400" />
        </div>
      ) : (
        <div className="grid gap-4">
          {bills.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 shadow-soft border border-slate-100 text-center">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-slate-300" />
              </div>
              <p className="text-slate-500 font-medium">No bills yet</p>
              <button
                onClick={() => setIsFormOpen(true)}
                className="text-mint-600 font-bold text-sm mt-2 hover:underline"
              >
                Add your first bill reminder
              </button>
            </div>
          ) : (
            bills.map((bill) => {
              const daysDue = getDaysDue(bill.due_date);
              const isOverdue = daysDue !== null && daysDue < 0;
              const isUrgent = daysDue !== null && daysDue <= 3 && daysDue >= 0;

              return (
                <div
                  key={bill.id}
                  className={`p-5 rounded-2xl border transition-all ${bill.is_paid
                    ? 'bg-slate-50 border-slate-100 opacity-75'
                    : 'bg-white border-slate-100 shadow-soft'
                    }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center ${bill.is_paid
                          ? 'bg-slate-200 text-slate-500'
                          : isOverdue
                            ? 'bg-coral-100 text-coral-600'
                            : isUrgent
                              ? 'bg-yellow-100 text-yellow-600'
                              : 'bg-blue-100 text-blue-600'
                          }`}
                      >
                        <Calendar className="w-6 h-6" />
                      </div>
                      <div>
                        <h3
                          className={`font-bold text-lg ${bill.is_paid ? 'text-slate-500 line-through' : 'text-slate-900'
                            }`}
                        >
                          {bill.name}
                        </h3>

                        <p className="text-xs text-slate-400 mt-0.5">
                          Due: {new Date(bill.due_date.split('T')[0]).toLocaleDateString('en-LK', {
                            day: 'numeric', month: 'short', year: 'numeric'
                          })}
                        </p>

                        <div className="flex items-center gap-2 text-sm font-medium">
                          <span className="text-slate-500">
                          Rs. {bill.amount.toLocaleString('en-LK', { minimumFractionDigits: 2 })} • {bill.recurrence}
                          </span>
                          {!bill.is_paid && (
                            <span
                              className={`px-2 py-0.5 rounded-full text-xs ${isOverdue
                                ? 'bg-coral-100 text-coral-700'
                                : isUrgent
                                  ? 'bg-yellow-100 text-yellow-700'
                                  : 'bg-slate-100 text-slate-600'
                                }`}
                            >
                              {isOverdue
                                ? `Overdue by ${Math.abs(daysDue)} days`
                                : daysDue === 0
                                  ? 'Due Today'
                                  : `Due in ${daysDue} days`}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleDeleteBill(bill.id)}
                        className="p-2 text-slate-400 hover:text-coral-500 hover:bg-coral-50 rounded-lg transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleMarkAsPaid(bill.id)}
                        disabled={bill.is_paid}
                        className={`px-4 py-2 rounded-xl font-bold text-sm transition-all flex items-center gap-2 ${bill.is_Paid
                          ? 'bg-slate-100 text-slate-400 cursor-default'
                          : 'bg-mint-500 text-white hover:bg-mint-600 shadow-lg hover:shadow-xl active:scale-95'
                          }`}
                      >
                        {bill.is_Paid ? (
                          <>
                            <CheckCircle className="w-4 h-4" /> Paid
                          </>
                        ) : (
                          'Mark Paid'
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {isFormOpen && (
        <BillForm onClose={() => setIsFormOpen(false)} onSubmit={handleAddBill} />
      )}
    </div>
  );
}
