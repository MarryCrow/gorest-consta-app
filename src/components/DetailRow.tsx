import type { ReactNode } from 'react';

interface DetailRowProps {
  label: string;
  value: ReactNode;
}

export const DetailRow = ({ label, value }: DetailRowProps) => (
  <div className="detail-row">
    <dt>{label}</dt>
    <dd>{value || '—'}</dd>
  </div>
);
