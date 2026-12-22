// src/app/index.tsx
import { BlurView } from 'expo-blur';
import { useRouter } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  FlatList,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  View
} from 'react-native';

import AnimatedBackground from '../components/AnimatedBackground';
import MovieCard from '../components/MovieCard';
import { INITIAL_MOVIES } from '../data/movies';
import { COLORS } from '../themes/colors';
import { getGenreIcon } from '../themes/genres';
import { ABSOLUTE_FILL } from '../themes/style';
import type { Movie } from '../types/movie';
import { styles } from './styles';

export default function HomeScreen() {
  const router = useRouter();
  const [movies] = useState<Movie[]>(INITIAL_MOVIES);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [searchFocused, setSearchFocused] = useState(false);

  const focusAnim = useRef(new Animated.Value(0)).current;
  const dotPulse = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    Animated.timing(focusAnim, {
      toValue: searchFocused ? 1 : 0,
      duration: 220,
      useNativeDriver: true,
    }).start();
  }, [searchFocused]);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(dotPulse, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(dotPulse, {
          toValue: 0.4,
          duration: 900,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const genres = useMemo(
    () => Array.from(new Set(movies.map((m) => m.genre))),
    [movies]
  );

  const filteredMovies = useMemo(
    () =>
      movies.filter((m) => {
        const matchesSearch = m.title
          .toLowerCase()
          .includes(searchQuery.toLowerCase());
        const matchesGenre = !selectedGenre || m.genre === selectedGenre;
        return matchesSearch && matchesGenre;
      }),
    [movies, searchQuery, selectedGenre]
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

      <AnimatedBackground />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Кинорейтинг</Text>
        <View style={styles.headerSubRow}>
          <Animated.View style={[styles.liveDot, { opacity: dotPulse }]} />
          <Text style={styles.headerSubtitle}>Топ фильмов</Text>
        </View>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={styles.searchGlass}>
          <BlurView intensity={30} tint="dark" style={ABSOLUTE_FILL} />

          {/* Оверлей-рамка при фокусе (вместо интерполяции цвета) */}
          <Animated.View
            pointerEvents="none"
            style={[
              ABSOLUTE_FILL,
              {
                borderRadius: 14,
                borderWidth: 1,
                borderColor: COLORS.accent,
                opacity: focusAnim,
              },
            ]}
          />

          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Поиск фильмов..."
            placeholderTextColor={COLORS.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
        </View>
      </View>

      {/* Genre chips */}
      <View style={styles.chipsWrap}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsContent}
        >
          <GenreChip
            label="Все"
            active={!selectedGenre}
            onPress={() => setSelectedGenre(null)}
          />
          {genres.map((g) => (
            <GenreChip
              key={g}
              label={g}
              icon={getGenreIcon(g)}
              active={selectedGenre === g}
              onPress={() => setSelectedGenre(g)}
            />
          ))}
        </ScrollView>
      </View>

      {/* List */}
      <FlatList
        data={filteredMovies}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <MovieCard
            movie={item}
            index={index}
            onPress={() => router.push(`/player/${item.id}`)}
          />
        )}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>🎞️</Text>
            <Text style={styles.emptyText}>Ничего не найдено</Text>
            <Text style={styles.emptyHint}>
              Попробуй изменить фильтр или поиск
            </Text>
          </View>
        }
        showsVerticalScrollIndicator={false}
      />

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          {filteredMovies.length} из {movies.length} фильмов
        </Text>
      </View>
    </SafeAreaView>
  );
}

function GenreChip({
  label,
  icon,
  active,
  onPress,
}: {
  label: string;
  icon?: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        active && styles.chipActive,
        pressed && { opacity: 0.7 },
      ]}
    >
      {icon ? <Text style={styles.chipIcon}>{icon}</Text> : null}
      <Text style={[styles.chipLabel, active && styles.chipLabelActive]}>
        {label}
      </Text>
    </Pressable>
  );
}