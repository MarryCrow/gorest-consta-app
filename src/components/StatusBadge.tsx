interface StatusBadgeProps {
  value: string;
}

export const StatusBadge = ({ value }: StatusBadgeProps) => {
  const normalizedValue = value.toLowerCase();
  const className = normalizedValue === 'active'
    ? 'status-badge status-badge_success'
    : 'status-badge status-badge_muted';

  return <span className={className}>{value || '—'}</span>;
};
