export function getTimeGreeting(date = new Date()) {
  const hour = date.getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function formatDashboardDate(date = new Date()) {
  try {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return 'Today';
  }
}

export function formatNumber(value) {
  const safe = Number.isFinite(value) ? value : 0;
  return Math.round(safe).toLocaleString('en-US');
}

export function formatLiters(ml) {
  const safeMl = Math.max(0, Number.isFinite(ml) ? ml : 0);
  return `${(safeMl / 1000).toFixed(2)} L`;
}

export function formatWeightValue(weightKg, unit = 'kg') {
  const safeKg = Number.isFinite(weightKg) ? weightKg : 0;
  if (unit === 'lb') {
    return `${(safeKg * 2.20462).toFixed(1)} lb`;
  }
  return `${safeKg.toFixed(1)} kg`;
}

export function formatHeightValue(heightCm, unit = 'kg') {
  const safeCm = Number.isFinite(heightCm) ? heightCm : 0;
  if (unit === 'lb') {
    const totalInches = Math.round(safeCm / 2.54);
    const feet = Math.floor(totalInches / 12);
    const inches = totalInches % 12;
    return `${feet}'${inches}"`;
  }
  return `${Math.round(safeCm)} cm`;
}

export function getInitials(fullName = '') {
  const parts = String(fullName).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'FT';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
