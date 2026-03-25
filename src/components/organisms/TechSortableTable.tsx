import React, { useState, useMemo } from 'react';
import { ChevronDown, ChevronUp, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

export interface Column<T> {
  key: keyof T | string; // string allows for composite keys if needed
  label: string;
  width?: string;
  align?: 'left' | 'center' | 'right';
  sortable?: boolean;
  render?: (item: T, index: number) => React.ReactNode;
}

interface TechSortableTableProps<T> {
  data: T[];
  columns: Column<T>[];
  rowKey: keyof T;
  pageSize?: number;
  className?: string;
  theme?: 'cyan' | 'amber'; // New prop for Atomic Design variant
}

// Atomic Styling Config
const THEME_STYLES = {
  cyan: {
    rankHeader: 'text-cyan-500/50',
    activeSort: 'text-cyan-400',
    badge: 'bg-cyan-500 text-black shadow-cyan-500/50',
    hover: 'hover:bg-cyan-900/10',
    highlightText: 'text-cyan-400',
  },
  amber: {
    rankHeader: 'text-amber-500/50',
    activeSort: 'text-amber-400',
    badge: 'bg-amber-500 text-black shadow-amber-500/50',
    hover: 'hover:bg-amber-900/10',
    highlightText: 'text-amber-400',
  }
};

export function TechSortableTable<T>({ 
  data, 
  columns, 
  rowKey, 
  pageSize = 5, 
  className,
  theme = 'cyan'
}: TechSortableTableProps<T>) {
  const [sortConfig, setSortConfig] = useState<{ key: keyof T | string; direction: 'asc' | 'desc' } | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const styles = THEME_STYLES[theme];

  // Sorting Logic
  const sortedData = useMemo(() => {
    // If we have a sort config, sort the data
    let result = [...data];
    
    if (sortConfig) {
      result.sort((a: any, b: any) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];

        if (aValue < bValue) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    
    return result;
  }, [data, sortConfig]);

  // Pagination Logic
  const totalPages = Math.ceil(sortedData.length / pageSize);
  
  // Ensure currentPage is valid when data changes
  const safeCurrentPage = Math.min(Math.max(1, currentPage), Math.max(1, totalPages || 1));
  
  const paginatedData = useMemo(() => {
    const start = (safeCurrentPage - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, safeCurrentPage, pageSize]);

  const handleSort = (key: keyof T | string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className={`flex flex-col h-full ${className || ''}`}>
      {/* Table Container - Scrollable Area */}
      <div className="flex-1 min-h-0 overflow-auto scrollbar-thin scrollbar-thumb-slate-800 scrollbar-track-transparent">
        <table className="w-full text-sm text-left border-collapse">
          <thead className="text-xs text-slate-400 uppercase bg-slate-900/50 sticky top-0 z-10 backdrop-blur-sm">
            <tr>
              {/* Rank Column */}
              <th className={`px-4 py-3 font-mono w-[60px] text-center ${styles.rankHeader}`}>#</th>
              
              {columns.map((col) => (
                <th 
                  key={String(col.key)} 
                  className={`px-4 py-3 font-medium tracking-wider ${col.width || ''} ${col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left'} ${col.sortable ? `cursor-pointer hover:${styles.highlightText} select-none group` : ''}`}
                  onClick={() => col.sortable && handleSort(col.key)}
                >
                  <div className={`flex items-center gap-1 ${col.align === 'right' ? 'justify-end' : col.align === 'center' ? 'justify-center' : 'justify-start'}`}>
                    {col.label}
                    {col.sortable && (
                      <span className="flex flex-col opacity-30 group-hover:opacity-100 transition-opacity">
                        <ChevronUp className={`w-3 h-3 -mb-1 ${sortConfig?.key === col.key && sortConfig.direction === 'asc' ? styles.activeSort + ' opacity-100' : ''}`} />
                        <ChevronDown className={`w-3 h-3 ${sortConfig?.key === col.key && sortConfig.direction === 'desc' ? styles.activeSort + ' opacity-100' : ''}`} />
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {paginatedData.map((item, index) => {
              // Calculate global rank
              const rank = (safeCurrentPage - 1) * pageSize + index + 1;
              const isTop3 = rank <= 3;
              
              return (
                <tr 
                  key={String(item[rowKey])} 
                  className={`${styles.hover} transition-colors group`}
                >
                  {/* Rank Cell */}
                  <td className="px-4 py-3 font-mono text-center">
                    <span className={`inline-flex items-center justify-center w-6 h-6 rounded-sm text-xs font-bold skew-x-[-10deg]
                      ${isTop3 
                        ? `${styles.badge} shadow-lg` 
                        : 'text-slate-500 bg-slate-800/30'}`}>
                      <span className="skew-x-[10deg]">{rank}</span>
                    </span>
                  </td>

                  {/* Data Cells */}
                  {columns.map((col) => (
                    <td 
                      key={String(col.key)} 
                      className={`px-4 py-3 text-slate-300 ${col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left'}`}
                    >
                      {col.render ? col.render(item, index) : (item as any)[col.key]}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="flex items-center justify-between px-4 py-2 border-t border-slate-800/50 bg-slate-900/30 text-xs font-mono mt-auto shrink-0">
        <div className="text-slate-500">
          Total <span className={`${styles.highlightText} font-bold`}>{sortedData.length}</span> items
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={() => handlePageChange(1)}
            disabled={safeCurrentPage === 1}
            className="p-1 rounded hover:bg-slate-800 text-slate-400 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
            title="First Page"
          >
            <ChevronsLeft className="w-4 h-4" />
          </button>
          
          <button 
            onClick={() => handlePageChange(safeCurrentPage - 1)}
            disabled={safeCurrentPage === 1}
            className="p-1 rounded hover:bg-slate-800 text-slate-400 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
            title="Previous Page"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <span className="text-slate-400 px-2">
            Page <span className="text-white font-bold">{safeCurrentPage}</span> of <span className="text-slate-500">{totalPages || 1}</span>
          </span>

          <button 
            onClick={() => handlePageChange(safeCurrentPage + 1)}
            disabled={safeCurrentPage === totalPages || totalPages === 0}
            className="p-1 rounded hover:bg-slate-800 text-slate-400 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
            title="Next Page"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <button 
            onClick={() => handlePageChange(totalPages)}
            disabled={safeCurrentPage === totalPages || totalPages === 0}
            className="p-1 rounded hover:bg-slate-800 text-slate-400 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
            title="Last Page"
          >
            <ChevronsRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
