interface StatusBadgeProps {
    value?: string | null;
}

export const StatusBadge = ({ value }: StatusBadgeProps) => {
    const safeValue = value?.trim();

    if (!safeValue) {
        return <span className="status-badge status-badge_muted">—</span>;
    }

    const normalizedValue = safeValue.toLowerCase();

    const className = normalizedValue === 'active'
        ? 'status-badge status-badge_success'
        : 'status-badge status-badge_muted';

    return <span className={className}>{safeValue}</span>;
};