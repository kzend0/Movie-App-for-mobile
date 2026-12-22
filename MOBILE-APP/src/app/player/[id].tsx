// src/app/player/[id].tsx
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useMemo } from 'react';
import {
    SafeAreaView,
    StatusBar,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import { INITIAL_MOVIES } from '../../data/movies';

/**
 * Базовый URL твоего FastAPI-сервера.
 *
 * Важно выбрать правильный host в зависимости от того, где запущен клиент:
 *  - iOS Simulator / веб:        http://localhost:8000
 *  - Android Emulator:           http://10.0.2.2:8000
 *  - Реальное устройство (Expo): http://<IP-компьютера-в-локальной-сети>:8000
 *
 * Можно вынести в EXPO_PUBLIC_API_URL в .env
 */
const API_URL =
  process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:8000';

export default function PlayerScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  // id из URL всегда строка — сравниваем через String(), чтобы
  // работать и с числовыми id в данных
  const movie = useMemo(
    () => INITIAL_MOVIES.find((m) => String(m.id) === String(id)),
    [id]
  );

  // Ссылка на стрим с бэкенда (FastAPI: GET /movies/{id}/stream)
  const videoUrl = `${API_URL}/movies/${id}/stream`;

  const player = useVideoPlayer(videoUrl, (p) => {
    p.loop = false;
    p.play(); // сразу запускаем при открытии экрана
  });

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#1a1a2e' }}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />

      {/* Шапка с кнопкой "Назад" */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 16,
          paddingVertical: 12,
        }}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            backgroundColor: '#333',
            paddingHorizontal: 14,
            paddingVertical: 8,
            borderRadius: 8,
          }}
        >
          <Text style={{ color: '#fff', fontSize: 16 }}>← Назад</Text>
        </TouchableOpacity>

        <Text
          style={{
            color: '#fff',
            fontSize: 18,
            fontWeight: 'bold',
            marginLeft: 12,
            flex: 1,
          }}
          numberOfLines={1}
        >
          {movie?.title ?? `Фильм #${id}`}
        </Text>
      </View>

      {/* Плеер */}
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <VideoView
          style={{
            width: '100%',
            aspectRatio: 16 / 9,
            backgroundColor: '#000',
          }}
          player={player}
          nativeControls
          allowsPictureInPicture
        />
      </View>

      {/* Подпись под плеером */}
      {movie && (
        <View style={{ paddingHorizontal: 16, paddingBottom: 16 }}>
          <Text style={{ color: '#fff', fontSize: 16, fontWeight: 'bold' }}>
            {movie.title}
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}