// src/app/index.tsx
import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect, useState } from 'react';
import {
  FlatList,
  SafeAreaView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import MovieCard from '../components/MovieCard';
import { INITIAL_MOVIES } from '../data/movies';
import type { Movie } from '../types/movie';
import { styles } from './styles';

// Компонент, который держит один плеер для одного фильма
function MovieItem({
  movie,
  isActive,
  onToggle,
}: {
  movie: Movie;
  isActive: boolean;
  onToggle: () => void;
}) {
  const player = useVideoPlayer(movie.videoUrl, (p) => {
    p.loop = false;
  });

  // Запускаем/останавливаем в зависимости от активности
  useEffect(() => {
    if (isActive) {
      player.play();
    } else {
      player.pause();
    }
  }, [isActive, player]);

  return (
    <View style={{ marginBottom: 12 }}>
      <MovieCard movie={movie} />

      {/* Кнопка "Смотреть" / "Скрыть" */}
      <TouchableOpacity
        onPress={onToggle}
        style={{
          backgroundColor: isActive ? '#555' : '#f4511e',
          padding: 12,
          borderRadius: 8,
          marginTop: 8,
          alignItems: 'center',
        }}
      >
        <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>
          {isActive ? '⏸ Скрыть' : '▶ Смотреть'}
        </Text>
      </TouchableOpacity>

      {/* Плеер показываем только когда активно */}
      {isActive && (
        <VideoView
          style={{
            width: '100%',
            aspectRatio: 16 / 9,
            borderRadius: 8,
            marginTop: 8,
            backgroundColor: '#000',
          }}
          player={player}
          nativeControls
          allowsPictureInPicture
        />
      )}
    </View>
  );
}

export default function HomeScreen() {
  const [movies] = useState<Movie[]>(INITIAL_MOVIES);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeId, setActiveId] = useState<string | null>(null);

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const togglePlayer = (id: string) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />

      {/* Заголовок */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🎬 Кинорейтинг</Text>
        <Text style={styles.headerSubtitle}>Топ фильмов</Text>
      </View>

      {/* Поиск */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="🔍 Поиск фильмов..."
          placeholderTextColor="#888"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Список фильмов с плеером */}
      <FlatList
        data={filteredMovies}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MovieItem
            movie={item}
            isActive={activeId === item.id}
            onToggle={() => togglePlayer(item.id)}
          />
        )}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Фильмы не найдены</Text>
          </View>
        }
        showsVerticalScrollIndicator={false}
        // Важно: не даём FlatList переиспользовать вьюхи с плеером
        removeClippedSubviews={false}
      />

      {/* Статистика */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Всего фильмов: {movies.length} | Показано: {filteredMovies.length}
        </Text>
      </View>
    </SafeAreaView>
  );
}