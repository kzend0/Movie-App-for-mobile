// src/components/MovieCard.tsx
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';

import { COLORS } from '../themes/colors';
import { getGenreIcon } from '../themes/genres';
import { ABSOLUTE_FILL } from '../themes/style';
import type { Movie } from '../types/movie';

// hex8 — работает и в LinearGradient, и на web
const GRADIENT_COLORS: [string, string] = ['#ffffff10', '#ffffff00'];
// градиент самой кнопки
const BUTTON_GRADIENT: [string, string] = ['#ff7a4d', '#e85a2a'];

type Props = {
  movie: Movie;
  index: number;
  onPress?: () => void;
};

export default function MovieCard({ movie, index, onPress }: Props) {
  const fade = useRef(new Animated.Value(0)).current;
  const slide = useRef(new Animated.Value(24)).current;
  const scale = useRef(new Animated.Value(1)).current;

  // пульсация свечения кнопки
  const glowPulse = useRef(new Animated.Value(0)).current;

  // пульсация свечения заголовка
  const titleGlow = useRef(new Animated.Value(0)).current;

  // entrance каскадом
  useEffect(() => {
    const delay = Math.min(index, 8) * 70;
    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 450,
        delay,
        useNativeDriver: true,
      }),
      Animated.timing(slide, {
        toValue: 0,
        duration: 450,
        delay,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  // «дыхание» свечения кнопки
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowPulse, {
          toValue: 1,
          duration: 1300,
          useNativeDriver: true,
        }),
        Animated.timing(glowPulse, {
          toValue: 0,
          duration: 1300,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  // «дыхание» свечения заголовка (только opacity, без масштаба)
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(titleGlow, {
          toValue: 1,
          duration: 1800,
          useNativeDriver: true,
        }),
        Animated.timing(titleGlow, {
          toValue: 0,
          duration: 1800,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.975,
      useNativeDriver: true,
      speed: 40,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 40,
    }).start();
  };

  const haloOpacity = glowPulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.28, 0.75],
  });

  const titleGlowOpacity = titleGlow.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.9],
  });

  return (
    <Animated.View
      style={[
        styles.wrapper,
        {
          opacity: fade,
          transform: [{ translateY: slide }, { scale }],
        },
      ]}
    >
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={styles.clip}
      >
        {/* Стекло */}
        <BlurView intensity={28} tint="dark" style={ABSOLUTE_FILL} />

        {/* Тонировка */}
        <View style={styles.tint} />

        {/* Верхний блик */}
        <LinearGradient
          colors={GRADIENT_COLORS}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={styles.topShine}
        />

        {/* Водяной знак-жанр */}
        <Text style={styles.watermark}>{getGenreIcon(movie.genre)}</Text>

        <View style={styles.content}>
          <View style={styles.headerRow}>
            <View style={styles.genreBadge}>
              <Text style={styles.genreIcon}>{getGenreIcon(movie.genre)}</Text>
              <Text style={styles.genreLabel}>{movie.genre}</Text>
            </View>

            <View style={styles.ratingPill}>
              <Text style={styles.ratingStar}>★</Text>
              <Text style={styles.ratingValue}>{movie.rating}</Text>
            </View>
          </View>

          {/* === ЗАГОЛОВОК с «дыханием» свечения === */}
          <View style={styles.titleWrap}>
            {/* базовый слой */}
            <Text numberOfLines={1} style={styles.title}>
              {movie.title}
            </Text>

            {/* слой-свечение (та же надпись + оранжевая тень) */}
            <Animated.Text
              pointerEvents="none"
              numberOfLines={1}
              style={[
                styles.title,
                styles.titleGlowLayer,
                { opacity: titleGlowOpacity },
              ]}
            >
              {movie.title}
            </Animated.Text>
          </View>

          <Text style={styles.meta}>{movie.year}</Text>

          {/* === СВЕТЯЩАЯСЯ КНОПКА === */}
          <View style={styles.watchButtonWrap}>
            <Animated.View
              pointerEvents="none"
              style={[styles.watchGlowHalo, { opacity: haloOpacity }]}
            />

            <View style={styles.watchButton}>
              <LinearGradient
                colors={BUTTON_GRADIENT}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={ABSOLUTE_FILL}
              />
              <Text style={styles.watchIcon}>▶</Text>
              <Text style={styles.watchText}>Смотреть</Text>
            </View>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 14,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 5,
  },
  clip: {
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  tint: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(20, 26, 46, 0.55)',
  },
  topShine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 60,
  },
  watermark: {
    position: 'absolute',
    right: -10,
    bottom: -20,
    fontSize: 120,
    opacity: 0.05,
  },
  content: {
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  genreBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  genreIcon: {
    fontSize: 13,
    marginRight: 6,
  },
  genreLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
    letterSpacing: 0.3,
  },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: 'rgba(255, 184, 77, 0.10)',
    borderWidth: 1,
    borderColor: 'rgba(255, 184, 77, 0.28)',
  },
  ratingStar: {
    color: COLORS.star,
    fontSize: 13,
    marginRight: 4,
  },
  ratingValue: {
    color: COLORS.star,
    fontSize: 13,
    fontWeight: '700',
  },

  // === Заголовок ===
  titleWrap: {
    position: 'relative',
    alignSelf: 'flex-start',
    maxWidth: '100%',
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  titleGlowLayer: {
    position: 'absolute',
    top: 0,
    left: 0,
    color: COLORS.textPrimary,
    textShadowColor: COLORS.accent,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
  },

  meta: {
    color: COLORS.textMuted,
    fontSize: 13,
    fontWeight: '500',
    marginTop: 6,
  },

  // === Кнопка ===
  watchButtonWrap: {
    alignSelf: 'flex-start',
    marginTop: 16,
    position: 'relative',
  },
  watchGlowHalo: {
    position: 'absolute',
    top: -6,
    left: -6,
    right: -6,
    bottom: -6,
    borderRadius: 18,
    backgroundColor: COLORS.accent,
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 18,
    elevation: 10,
  },
  watchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.85,
    shadowRadius: 12,
    elevation: 8,
  },
  watchIcon: {
    color: '#ffffff',
    fontSize: 11,
    marginRight: 8,
    textShadowColor: 'rgba(255,255,255,0.6)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 4,
  },
  watchText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.3,
    textShadowColor: 'rgba(0,0,0,0.25)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
});