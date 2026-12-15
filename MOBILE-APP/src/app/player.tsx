// src/app/player.tsx
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Text, TouchableOpacity, View } from 'react-native';

import { styles } from './styles';

export default function PlayerScreen() {
  const { id, title } = useLocalSearchParams<{ id: string; title: string }>();
  const router = useRouter();



  
  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>{title}</Text>
      <Text style={styles.headerSubtitle}>ID: {id}</Text>

      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.headerSubtitle}>← Назад</Text>
      </TouchableOpacity>
    </View>
  );
}