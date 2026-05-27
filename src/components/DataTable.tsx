import type { KeyboardEvent } from 'react';
import type { TableColumn } from '../types';

interface DataTableProps<T> {
  columns: Array<TableColumn<T>>;
  items: T[];
  getRowKey: (item: T) => number | string;
  onRowClick: (item: T) => void;
  emptyText: string;
}

export const DataTable = <T,>({ columns, items, getRowKey, onRowClick, emptyText }: DataTableProps<T>) => {
  const handleKeyDown = (event: KeyboardEvent<HTMLTableRowElement>, item: T) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onRowClick(item);
    }
  };

  if (items.length === 0) {
    return <div className="empty-state">{emptyText}</div>;
  }

  return (
    <div className="table-scroll">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key} style={{ width: column.width }}>
                {column.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr
              key={getRowKey(item)}
              tabIndex={0}
              role="button"
              onClick={() => onRowClick(item)}
              onKeyDown={(event) => handleKeyDown(event, item)}
            >
              {columns.map((column) => (
                <td key={column.key}>{column.render(item)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
