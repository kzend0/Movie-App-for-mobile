// src/app/player/[id].tsx
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useMemo } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

import { INITIAL_MOVIES } from '../../data/movies';
import { COLORS } from '../../themes/colors';
import { getGenreIcon } from '../../themes/genres';
import { styles } from './Player_style';

export default function PlayerScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { height } = useWindowDimensions();

  const movie = useMemo(
    () => INITIAL_MOVIES.find((m) => m.id === id),
    [id]
  );

  // source — null если фильма нет; хук всё равно вызывается (rules of hooks)
  const source = movie?.videoUrl || null;
  const player = useVideoPlayer(source, (p) => {
    p.loop = false;
  });

  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/');
  };

  // Фильм не найден
  if (!movie) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
        <View style={styles.notFound}>
          <Text style={styles.notFoundIcon}>🎬</Text>
          <Text style={styles.notFoundTitle}>Фильм не найден</Text>
          <Text style={styles.notFoundHint}>
            Возможно, он был удалён или ссылка неверна
          </Text>
          <Pressable onPress={goBack} style={styles.notFoundButton}>
            <Text style={styles.notFoundButtonText}>← Вернуться к списку</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const hasVideo = Boolean(movie.videoUrl);
  // оставляем место под header и инфо-панель
  const maxVideoHeight = Math.max(height - 240, 160);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.headerBar}>
          <Pressable
            onPress={goBack}
            style={({ pressed }) => [
              styles.backButton,
              pressed && { opacity: 0.7 },
            ]}
          >
            <Text style={styles.backButtonText}>← Назад</Text>
          </Pressable>
        </View>

        {/* Video */}
        <View style={styles.videoWrap}>
          <View style={[styles.videoFrame, { maxHeight: maxVideoHeight }]}>
            {hasVideo ? (
           <VideoView
  player={player}
  style={styles.video}
  nativeControls={true}
  fullscreenOptions={{ enable: true }}
  contentFit="contain"
  playsInline
  crossOrigin={undefined}
/>
            ) : (
              <View style={styles.noVideo}>
                <Text style={styles.noVideoIcon}>🎬</Text>
                <Text style={styles.noVideoText}>Видео недоступно</Text>
              </View>
            )}
          </View>
        </View>

        {/* Info */}
        <View style={styles.infoRow}>
          <View style={styles.titleBlock}>
            <Text style={styles.title} numberOfLines={2}>
              {movie.title}
            </Text>
            <View style={styles.metaRow}>
              <View style={styles.genreBadge}>
                <Text style={styles.genreIcon}>
                  {getGenreIcon(movie.genre)}
                </Text>
                <Text style={styles.genreLabel}>{movie.genre}</Text>
              </View>
              <Text style={styles.year}>{movie.year}</Text>
            </View>
          </View>

          <View style={styles.ratingPill}>
            <Text style={styles.ratingStar}>★</Text>
            <Text style={styles.ratingValue}>{movie.rating}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}