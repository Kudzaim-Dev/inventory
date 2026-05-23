import React from 'react';
import { motion } from 'framer-motion';

interface DashboardCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: { value: number; direction: 'up' | 'down' };
  onClick?: () => void;
}

export const DashboardCard: React.FC<DashboardCardProps> = ({ title, value, icon, trend, onClick }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      onClick={onClick}
      className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-6 shadow-sm hover:shadow-md cursor-pointer transition-all"
    >
      <div className="flex items-center justify-between gap-2 sm:gap-4">
        <div className="min-w-0 flex-1">
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate">{title}</p>
          <p className="text-lg sm:text-2xl font-bold mt-1 sm:mt-2 text-gray-900 dark:text-white truncate">{value}</p>
          {trend && (
            <p className={`text-xs sm:text-sm mt-1 sm:mt-2 ${trend.direction === 'up' ? 'text-green-600' : 'text-red-600'}`}>
              {trend.direction === 'up' ? '↑' : '↓'} {Math.abs(trend.value)}%
            </p>
          )}
        </div>
        <div className="text-2xl sm:text-3xl text-blue-600 flex-shrink-0">{icon}</div>
      </div>
    </motion.div>
  );
};

interface TableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  render?: (value: any, row: any) => React.ReactNode;
}

interface DataTableProps {
  columns: TableColumn[];
  data: any[];
  loading?: boolean;
  pagination?: { page: number; pageSize: number; total: number; onPageChange: (page: number) => void };
  actions?: (row: any) => React.ReactNode;
}

export const DataTable: React.FC<DataTableProps> = ({ columns, data, loading, pagination, actions }) => {
  return (
    <div className="overflow-x-auto -mx-4 sm:mx-0">
      <table className="w-full text-xs sm:text-sm">
        <thead className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <tr>
            {columns.map((col) => (
              <th key={col.key} className="px-3 sm:px-4 py-2 sm:py-3 text-left font-semibold text-gray-700 dark:text-gray-300 whitespace-nowrap">
                {col.label}
              </th>
            ))}
            {actions && <th className="px-3 sm:px-4 py-2 sm:py-3 text-left font-semibold whitespace-nowrap">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={columns.length + (actions ? 1 : 0)} className="px-3 sm:px-4 py-6 sm:py-8 text-center text-gray-500">
                Loading...
              </td>
            </tr>
          ) : data.length === 0 ? (
            <tr>
              <td colSpan={columns.length + (actions ? 1 : 0)} className="px-3 sm:px-4 py-6 sm:py-8 text-center text-gray-500">
                No data
              </td>
            </tr>
          ) : (
            data.map((row, idx) => (
              <tr key={idx} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
                {columns.map((col) => (
                  <td key={col.key} className="px-3 sm:px-4 py-3 text-gray-700 dark:text-gray-300 whitespace-nowrap overflow-hidden overflow-ellipsis">
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
                {actions && <td className="px-3 sm:px-4 py-3">{actions(row)}</td>}
              </tr>
            ))
          )}
        </tbody>
      </table>

      {pagination && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between px-3 sm:px-4 py-3 border-t border-gray-200 dark:border-gray-700">
          <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 text-center sm:text-left">
            Page {pagination.page} of {Math.ceil(pagination.total / pagination.pageSize)} ({pagination.total} total)
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => pagination.onPageChange(Math.max(1, pagination.page - 1))}
              disabled={pagination.page === 1}
              className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded disabled:opacity-50"
            >
              Previous
            </button>
            <button
              onClick={() => pagination.onPageChange(pagination.page + 1)}
              disabled={pagination.page >= Math.ceil(pagination.total / pagination.pageSize)}
              className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

interface ChartProps {
  data: any[];
  title: string;
  xAxisKey: string;
  yAxisKey: string;
}

export const SimpleChart: React.FC<ChartProps> = ({ data, title, xAxisKey, yAxisKey }) => {
  const maxValue = Math.max(...data.map((d) => d[yAxisKey]));

  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
      <h3 className="text-lg font-semibold mb-4">{title}</h3>
      <div className="flex items-end justify-between h-64 gap-2">
        {data.map((item, idx) => (
          <div key={idx} className="flex flex-col items-center flex-1">
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: `${(item[yAxisKey] / maxValue) * 100}%` }}
              className="w-full bg-gradient-to-t from-blue-600 to-blue-400 rounded-t"
            />
            <span className="text-xs mt-2 text-gray-600 dark:text-gray-400">{item[xAxisKey]}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
