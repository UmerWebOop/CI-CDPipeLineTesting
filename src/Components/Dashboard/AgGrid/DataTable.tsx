import React, { useState, useMemo, useCallback } from 'react';
import './DataTable.css';

// Types
export interface Column<T> {
  key: keyof T;
  header: string;
  width?: string;
  sortable?: boolean;
  searchable?: boolean;
  render?: (value: any, row: T) => React.ReactNode;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  pageSize?: number;
  pageSizeOptions?: number[];
  showSearch?: boolean;
  showPagination?: boolean;
  showRowCount?: boolean;
  showMultiSelect?: boolean;
  showColumnSelector?: boolean;
  loading?: boolean;
  emptyMessage?: string;
  onRowSelect?: (selectedRows: T[]) => void;
  onRowClick?: (row: T) => void;
  className?: string;
  searchPlaceholder?: string;
  sortable?: boolean;
  resizable?: boolean;
  striped?: boolean;
  hoverable?: boolean;
  compact?: boolean;
}

export interface SortConfig {
  key: string;
  direction: 'asc' | 'desc';
}

const DataTable = <T extends Record<string, any>>({
  data,
  columns,
  pageSize = 10,
  pageSizeOptions = [5, 10, 25, 50, 100],
  showSearch = true,
  showPagination = true,
  showRowCount = true,
  showMultiSelect = true,
  showColumnSelector = true,
  loading = false,
  emptyMessage = 'No data available',
  onRowSelect,
  onRowClick,
  className = '',
  searchPlaceholder = 'Search...',
  sortable = true,
  resizable = false,
  striped = true,
  hoverable = true,
  compact = false,
}: DataTableProps<T>) => {
  // State
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSizeState, setPageSizeState] = useState(pageSize);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [visibleColumns, setVisibleColumns] = useState<Set<string>>(
    new Set(columns.map(col => col.key as string))
  );
  const [columnWidths, setColumnWidths] = useState<Record<string, number>>({});

  // Memoized filtered and sorted data
  const filteredData = useMemo(() => {
    let filtered = data;

    // Search filtering
    if (searchTerm) {
      const searchableColumns = columns.filter(col => col.searchable !== false);
      filtered = data.filter(row =>
        searchableColumns.some(col => {
          const value = row[col.key];
          return value?.toString().toLowerCase().includes(searchTerm.toLowerCase());
        })
      );
      setColumnWidths(columnWidths);
    }

    // Sorting
    if (sortConfig) {
      filtered = [...filtered].sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];

        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }, [data, searchTerm, sortConfig, columns]);

  // Pagination
  const totalPages = Math.ceil(filteredData.length / pageSizeState);
  const startIndex = (currentPage - 1) * pageSizeState;
  const endIndex = startIndex + pageSizeState;
  const paginatedData = filteredData.slice(startIndex, endIndex);

  // Handlers
  const handleSort = useCallback((key: string) => {
    if (!sortable) return;

    setSortConfig(current => {
      if (current?.key === key) {
        return {
          key,
          direction: current.direction === 'asc' ? 'desc' : 'asc',
        };
      }
      return { key, direction: 'asc' };
    });
  }, [sortable]);

  const handleRowSelect = useCallback((row: T, checked: boolean) => {
    const rowId = JSON.stringify(row);
    const newSelected = new Set(selectedRows);
    
    if (checked) {
      newSelected.add(rowId);
    } else {
      newSelected.delete(rowId);
    }
    
    setSelectedRows(newSelected);
    onRowSelect?.(Array.from(newSelected).map(id => JSON.parse(id)));
  }, [selectedRows, onRowSelect]);

  const handleSelectAll = useCallback((checked: boolean) => {
    if (checked) {
      const allRowIds = new Set(paginatedData.map(row => JSON.stringify(row)));
      setSelectedRows(allRowIds);
      onRowSelect?.(paginatedData);
    } else {
      setSelectedRows(new Set());
      onRowSelect?.([]);
    }
  }, [paginatedData, onRowSelect]);

  const handleColumnToggle = useCallback((columnKey: string) => {
    setVisibleColumns(current => {
      const newVisible = new Set(current);
      if (newVisible.has(columnKey)) {
        newVisible.delete(columnKey);
      } else {
        newVisible.add(columnKey);
      }
      return newVisible;
    });
  }, []);

  // const handleResize = useCallback((columnKey: string, width: number) => {
  //   if (!resizable) return;
  //   setColumnWidths(current => ({
  //     ...current,
  //     [columnKey]: width,
  //   }));
  // }, [resizable]);

  // Render helpers
  const renderSortIcon = (columnKey: string) => {
    if (!sortable || !columns.find(col => col.key === columnKey)?.sortable) return null;
    
    const isSorted = sortConfig?.key === columnKey;
    const direction = sortConfig?.direction;
    
    return (
      <span className="sort-icon">
        {isSorted ? (
          direction === 'asc' ? '↑' : '↓'
        ) : (
          '↕'
        )}
      </span>
    );
  };

  const renderCell = (column: Column<T>, row: T) => {
    const value = row[column.key];
    
    if (column.render) {
      return column.render(value, row);
    }
    
    return value?.toString() || '';
  };

  const isRowSelected = (row: T) => {
    return selectedRows.has(JSON.stringify(row));
  };

  const visibleColumnsArray = columns.filter(col => visibleColumns.has(col.key as string));

  return (
    <div className={`data-table-container ${className}`}>
      {/* Header Controls */}
      <div className="data-table-header">
        {showSearch && (
          <div className="search-container">
            <input
              type="text"
              placeholder={searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="clear-search"
                title="Clear search"
              >
                ×
              </button>
            )}
          </div>
        )}

        {showColumnSelector && (
          <div className="column-selector">
            <button className="column-selector-toggle">
              Columns ▼
            </button>
            <div className="column-selector-dropdown">
              {columns.map(column => (
                <label key={column.key as string} className="column-option">
                  <input
                    type="checkbox"
                    checked={visibleColumns.has(column.key as string)}
                    onChange={() => handleColumnToggle(column.key as string)}
                  />
                  {column.header}
                </label>
              ))}
            </div>
          </div>
        )}

        {showRowCount && (
          <div className="row-count">
            Showing {startIndex + 1}-{Math.min(endIndex, filteredData.length)} of {filteredData.length} rows
          </div>
        )}
      </div>

      {/* Table */}
      <div className="data-table-wrapper">
        <table className={`data-table ${compact ? 'compact' : ''} ${striped ? 'striped' : ''} ${hoverable ? 'hoverable' : ''}`}>
          <thead>
            <tr>
              {showMultiSelect && (
                <th className="select-column">
                  <input
                    type="checkbox"
                    checked={paginatedData.length > 0 && paginatedData.every(row => isRowSelected(row))}
                    // indeterminate={paginatedData.some(row => isRowSelected(row)) && !paginatedData.every(row => isRowSelected(row))}
                    onChange={(e) => handleSelectAll(e.target.checked)}
                  />
                </th>
              )}
              {visibleColumnsArray.map(column => (
                <th
                  key={column.key as string}
                  className={`${sortable && column.sortable !== false ? 'sortable' : ''}`}
                  style={{
                    width: column.width || columnWidths[column.key as string] || 'auto' ,
                    cursor: sortable && column.sortable !== false ? 'pointer' : 'default',
                  }}
                  onClick={() => handleSort(column.key as string)}
                >
                  <div className="header-content">
                    <span>{column.header}</span>
                    {renderSortIcon(column.key as string)}
                  </div>
                  {resizable && (
                    <div
                      className="resize-handle"
                      onMouseDown={(e) => {
                        // Resize logic would go here
                        e.stopPropagation();
                      }}
                    />
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={visibleColumnsArray.length + (showMultiSelect ? 1 : 0)} className="loading-cell">
                  <div className="loading-spinner">Loading...</div>
                </td>
              </tr>
            ) : paginatedData.length === 0 ? (
              <tr>
                <td colSpan={visibleColumnsArray.length + (showMultiSelect ? 1 : 0)} className="empty-cell">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              paginatedData.map((row, index) => (
                <tr
                  key={index}
                  className={`${isRowSelected(row) ? 'selected' : ''}`}
                  onClick={() => onRowClick?.(row)}
                >
                  {showMultiSelect && (
                    <td className="select-column">
                      <input
                        type="checkbox"
                        checked={isRowSelected(row)}
                        onChange={(e) => handleRowSelect(row, e.target.checked)}
                        onClick={(e) => e.stopPropagation()}
                      />
                    </td>
                  )}
                  {visibleColumnsArray.map(column => (
                    <td key={column.key as string}>
                      {renderCell(column, row)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {showPagination && totalPages > 1 && (
        <div className="pagination-container">
          <div className="pagination-info">
            <span>
              Page {currentPage} of {totalPages}
            </span>
            <select
              value={pageSizeState}
              onChange={(e) => {
                setPageSizeState(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="page-size-selector"
            >
              {pageSizeOptions.map(size => (
                <option key={size} value={size}>
                  {size} per page
                </option>
              ))}
            </select>
          </div>

          <div className="pagination-controls">
            <button
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              className="pagination-btn"
            >
              «
            </button>
            <button
              onClick={() => setCurrentPage(current => current - 1)}
              disabled={currentPage === 1}
              className="pagination-btn"
            >
              ‹
            </button>

            {/* Page numbers */}
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNum;
              if (totalPages <= 5) {
                pageNum = i + 1;
              } else if (currentPage <= 3) {
                pageNum = i + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i;
              } else {
                pageNum = currentPage - 2 + i;
              }

              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`pagination-btn ${currentPage === pageNum ? 'active' : ''}`}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              onClick={() => setCurrentPage(current => current + 1)}
              disabled={currentPage === totalPages}
              className="pagination-btn"
            >
              ›
            </button>
            <button
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages}
              className="pagination-btn"
            >
              »
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataTable; 