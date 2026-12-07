export const FITNESS_GOALS = [
  'Build Muscle',
  'Lose Fat',
  'Strength Gain',
  'Athletic Conditioning',
];

export const EXPERIENCE_LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

export const UNIT_OPTIONS = [
  { key: 'kg', label: 'Metric (kg / cm)' },
  { key: 'lb', label: 'Imperial (lb / ft)' },
];

export const NOTIFICATION_ITEMS = [
  {
    key: 'workoutReminders',
    title: 'Workout Reminders',
    description: 'Daily reminder for your scheduled training split',
  },
  {
    key: 'restTimerAlerts',
    title: 'Rest Timer Alerts',
    description: 'Notify when set rest countdown reaches zero',
  },
  {
    key: 'hydrationNudges',
    title: 'Hydration Nudges',
    description: 'Periodic water intake reminders throughout the day',
  },
  {
    key: 'weeklyProgressDigest',
    title: 'Weekly Progress Digest',
    description: 'Summary of weekly volume, consistency, and PRs',
  },
];

export const PRIVACY_ITEMS = [
  {
    key: 'privateProfile',
    title: 'Private Athlete Profile',
    description: 'Keep workout logs and body stats visible only to you',
  },
  {
    key: 'sharePersonalRecords',
    title: 'Share Personal Records',
    description: 'Allow PR milestones to appear in future community feeds',
  },
  {
    key: 'analyticsTelemetry',
    title: 'App Performance Diagnostics',
    description: 'Share anonymous crash and performance diagnostics',
  },
];

export const DEFAULT_PROFILE_DATA = {
  isDemoData: true,
  user: {
    fullName: 'Alex Mercer',
    handle: '@alex.mercer',
    bio: 'Progressive overload, high protein, consistent sleep.',
    memberSince: 'Oct 2026',
  },
  fitnessGoal: 'Build Muscle',
  heightCm: 178,
  weightKg: 76.4,
  experienceLevel: 'Intermediate',
  preferredUnit: 'kg',
  notifications: {
    workoutReminders: true,
    restTimerAlerts: true,
    hydrationNudges: false,
    weeklyProgressDigest: true,
  },
  privacy: {
    privateProfile: true,
    sharePersonalRecords: false,
    analyticsTelemetry: true,
  },
};
