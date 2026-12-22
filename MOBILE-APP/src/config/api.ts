// src/config/api.ts
import Constants from 'expo-constants';
import { Platform } from 'react-native';

const BACKEND_PORT = 8000;

function getBackendHost(): string {
  // ── Web: берём текущий hostname (localhost или IP, по которому ты зашёл)
  if (Platform.OS === 'web') {
    const host =
      typeof window !== 'undefined' ? window.location.hostname : 'localhost';
    return host || 'localhost';
  }

  // ── Натив: хост берём из Metro (expo-constants)
  const hostUri =
    Constants.expoConfig?.hostUri ??
    // @ts-ignore устаревшее поле, но встречается в старых SDK
    Constants.manifest?.debuggerHost ??
    'localhost:8081';

  const host = String(hostUri).split(':')[0];

  // Android-эмулятор: localhost внутри эмулятора = сам эмулятор.
  // Хост-машина доступна по 10.0.2.2
  if (
    Platform.OS === 'android' &&
    (host === 'localhost' || host === '127.0.0.1')
  ) {
    return '10.0.2.2';
  }

  return host;
}

export const API_BASE = `http://${getBackendHost()}:${BACKEND_PORT}`;

/**
 * Полный URL для стриминга видео с FastAPI:
 *   GET {API_BASE}/movies/{id}/stream
 */
export function streamUrl(movieId: string | number): string {
  return `${API_BASE}/movies/${movieId}/stream`;
}