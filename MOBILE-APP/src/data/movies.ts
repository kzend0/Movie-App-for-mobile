import type { Movie } from '../types/movie';

// Тестовые данные
export const INITIAL_MOVIES: Movie[] = [
  { id: '1', title: 'Дюна: Часть вторая', rating: 8.5, year: 2024, genre: 'Фантастика', videoUrl: '../videos/lesson_1', },
  { id: '2', title: 'Оппенгеймер', rating: 8.3, year: 2023, genre: 'Драма', videoUrl: '../videos/lesson_1', },
  { id: '3', title: 'Барби', rating: 7.1, year: 2023, genre: 'Комедия', videoUrl: '../videos/lesson_1',},
  { id: '4', title: 'Настоящий детектив', rating: 8.9, year: 2024, genre: 'Детектив',videoUrl: '../videos/lesson_1', },
  { id: '5', title: 'Годзилла: Минус один', rating: 7.8, year: 2023, genre: 'Экшн', videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', }
]