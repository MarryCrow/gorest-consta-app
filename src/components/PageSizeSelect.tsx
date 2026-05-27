import type { PageSize } from '../types';

const PAGE_SIZES: PageSize[] = [10, 25, 50];

interface PageSizeSelectProps {
  value: PageSize;
  onChange: (value: PageSize) => void;
}

export const PageSizeSelect = ({ value, onChange }: PageSizeSelectProps) => (
  <label className="page-size-select">
    <span>На странице</span>
    <select
      value={value}
      onChange={(event) => onChange(Number(event.target.value) as PageSize)}
      aria-label="Количество элементов на странице"
    >
      {PAGE_SIZES.map((pageSize) => (
        <option key={pageSize} value={pageSize}>
          {pageSize}
        </option>
      ))}
    </select>
  </label>
);
