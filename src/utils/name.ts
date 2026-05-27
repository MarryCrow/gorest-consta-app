export const splitFullName = (name?: string | null) => {
    const safeName = name?.trim();

    if (!safeName) {
        return { firstName: '—', lastName: '—' };
    }

    const parts = safeName.split(/\s+/).filter(Boolean);

    if (parts.length === 1) {
        return { firstName: parts[0], lastName: '—' };
    }

    return {
        firstName: parts[0],
        lastName: parts.slice(1).join(' '),
    };
};