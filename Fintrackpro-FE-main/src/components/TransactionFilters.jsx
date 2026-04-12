
import React from 'react';
import { Filter, Calendar, Tag } from 'lucide-react';

export function TransactionFilters({ filters, onFilterChange }) {
  return (
    <div className="flex flex-wrap gap-3 mb-6">
      <div className="relative">
        <Filter className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
        <select
          value={filters.type}
          onChange={(e) => onFilterChange('type', e.target.value)}
          className="pl-9 pr-8 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:border-mint-500 focus:ring-2 focus:ring-mint-200 outline-none appearance-none cursor-pointer hover:border-slate-300">

          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      <div className="relative">
        <Tag className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
        <select
          value={filters.category}
          onChange={(e) => onFilterChange('category', e.target.value)}
          className="pl-9 pr-8 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:border-mint-500 focus:ring-2 focus:ring-mint-200 outline-none appearance-none cursor-pointer hover:border-slate-300">

          <option value="all">All Categories</option>
          <option value="food and dining">Food and Dining</option>
          <option value="shopping">Shopping</option>
          <option value="transport">Transport</option>
          <option value="utilities">Utilities</option>
          <option value="bills">Bills</option>
          <option value="entertainment">Entertainment</option>
          <option value="medicine">Medicine</option>
          <option value="other">Other</option>
          <option value="income">Income</option>
        </select>
      </div>

      <div className="relative">
        <Calendar className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
        <select
          value={filters.dateRange}
          onChange={(e) => onFilterChange('dateRange', e.target.value)}
          className="pl-9 pr-8 py-2 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:border-mint-500 focus:ring-2 focus:ring-mint-200 outline-none appearance-none cursor-pointer hover:border-slate-300">

          <option value="all">All Time</option>
          <option value="thisMonth">This Month</option>
          <option value="lastMonth">Last Month</option>
          <option value="last3Months">Last 3 Months</option>
        </select>
      </div>
    </div>);

}
