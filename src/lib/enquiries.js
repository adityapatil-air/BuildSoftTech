import { CATEGORIES } from '../data/forms';

export const LEAD_STATUS = { new: 'New', contacted: 'Contacted', follow_up: 'Follow-up', converted: 'Converted', closed: 'Closed' };

// Older enquiries have no stored category, so it is worked out from the form they came from.
export const categoryOf = (row) => {
  if (row.details?.category) return row.details.category;
  if (row.kind === 'demo') return 'Training';
  if (row.kind === 'internship') return 'Internship';
  const t = String(row.topic || '').toLowerCase();
  if (t.includes('patent')) return 'Patent';
  if (t.includes('book')) return 'Books';
  if (/publication|research/.test(t)) return 'Research';
  return CATEGORIES.find((c) => c.toLowerCase() === t) || 'General';
};
