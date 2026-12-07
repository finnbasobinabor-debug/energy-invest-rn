export type Project = { id: string; name: string; type: 'Solar' | 'Wind' | 'Hydro'; returnPct: number; months: number };
const types = ['Solar', 'Wind', 'Hydro'] as const;

export const PROJECTS: Project[] = Array.from({ length: 1000 }, (_, i) => ({
  id: String(i),
  name: `Project ${i + 1}`,
  type: types[i % 3],
  returnPct: +(5 + (i % 12) + (i % 10) / 10).toFixed(1),
  months: 3 + (i % 4) * 3,
}));

export const FEATURED: Project[] = [
  { id: 'f1', name: 'Millmando Wind', type: 'Wind', returnPct: 15.8, months: 3 },
  { id: 'f2', name: 'Millmando Fields', type: 'Solar', returnPct: 7.5, months: 9 },
  { id: 'f3', name: 'Sunreach Panels', type: 'Solar', returnPct: 9.1, months: 6 },
  { id: 'f4', name: 'Tidegrid Hydro', type: 'Hydro', returnPct: 11.2, months: 12 },
];
