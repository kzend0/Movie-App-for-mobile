// src/app/index.tsx
import { useRouter } from 'expo-router';
import { useState } from 'react';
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

export default function HomeScreen() {
  const router = useRouter();
  const [movies] = useState<Movie[]>(INITIAL_MOVIES);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openPlayer = (id: string) => {
    // переходим на /player/<id>
    router.push(`/player/${id}`);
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

      {/* Список фильмов */}
      <FlatList
        data={filteredMovies}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ marginBottom: 12 }}>
            <MovieCard movie={item} />

            <TouchableOpacity
              onPress={() => openPlayer(item.id)}
              style={{
                backgroundColor: '#f4511e',
                padding: 12,
                borderRadius: 8,
                marginTop: 8,
                alignItems: 'center',
              }}
            >
              <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>
                ▶ Смотреть
              </Text>
            </TouchableOpacity>
          </View>
        )}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Фильмы не найдены</Text>
          </View>
        }
        showsVerticalScrollIndicator={false}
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