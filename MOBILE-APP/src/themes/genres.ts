// src/theme/genres.ts
export const GENRE_ICONS: Record<string, string> = {
  'Хоррор': '👻',
  'Комедия': '🤡',
  'Боевик': '💥',
  'Драма': '🎭',
  'Фантастика': '🚀',
  'Романтика': '💕',
  'Триллер': '🔪',
  Horror: '👻',
  Comedy: '🤡',
  Action: '💥',
  Drama: '🎭',
  'Sci-Fi': '🚀',
  Romance: '💕',
  Thriller: '🔪',
};

export function getGenreIcon(genre: string): string {
  const key = genre?.trim();
  if (!key) return '🎞️';
  return (
    GENRE_ICONS[key] ??
    GENRE_ICONS[key[0].toUpperCase() + key.slice(1).toLowerCase()] ??
    '🎞️'
  );
}