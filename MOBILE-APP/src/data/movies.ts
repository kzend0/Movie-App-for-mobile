import { streamUrl } from '@/config/api';
import type { Movie } from '../types/movie';

// Тестовые данные
export const INITIAL_MOVIES: Movie[] = [
  { id: '1', title: 'Дюна: Часть вторая', rating: 8.5, year: 2024, genre: 'Фантастика', videoUrl: streamUrl("1"), },
  { id: '2', title: 'Оппенгеймер', rating: 8.3, year: 2023, genre: 'Драма', videoUrl: streamUrl("2") },
  { id: '3', title: 'Барби', rating: 7.1, year: 2023, genre: 'Комедия', videoUrl: streamUrl("3"),},
  { id: '4', title: 'Настоящий детектив', rating: 8.9, year: 2024, genre: 'Детектив',videoUrl: streamUrl("4"), },
  { id: '5', title: 'Годзилла: Минус один', rating: 7.8, year: 2023, genre: 'Экшн', videoUrl: streamUrl("5"), }
]