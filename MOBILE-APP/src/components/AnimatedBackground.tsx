// src/components/AnimatedBackground.tsx
import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

import { COLORS } from '../themes/colors';
import { ABSOLUTE_FILL } from '../themes/style';

export default function AnimatedBackground() {
  const d1 = useRef(new Animated.Value(0)).current;
  const d2 = useRef(new Animated.Value(0)).current;
  const d3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = (v: Animated.Value, duration: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.timing(v, { toValue: 1, duration, useNativeDriver: true }),
          Animated.timing(v, { toValue: 0, duration, useNativeDriver: true }),
        ])
      ).start();

    loop(d1, 12000);
    loop(d2, 16000);
    loop(d3, 20000);
  }, []);

  return (
    <View pointerEvents="none" style={ABSOLUTE_FILL}>
      <Animated.View
        style={[
          styles.blob,
          styles.blobTop,
          { backgroundColor: COLORS.blobBlue },
          {
            transform: [
              {
                translateX: d1.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 50],
                }),
              },
              {
                translateY: d1.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 40],
                }),
              },
            ],
          },
        ]}
      />
      <Animated.View
        style={[
          styles.blob,
          styles.blobMid,
          { backgroundColor: COLORS.blobPurple },
          {
            transform: [
              {
                translateX: d2.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, -60],
                }),
              },
              {
                translateY: d2.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 50],
                }),
              },
            ],
          },
        ]}
      />
      <Animated.View
        style={[
          styles.blob,
          styles.blobBottom,
          { backgroundColor: COLORS.blobCyan },
          {
            transform: [
              {
                translateX: d3.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 40],
                }),
              },
              {
                translateY: d3.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, -60],
                }),
              },
            ],
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  blob: {
    position: 'absolute',
    borderRadius: 999,
  },
  blobTop: {
    top: -140,
    right: -100,
    width: 380,
    height: 380,
  },
  blobMid: {
    top: '40%',
    left: -160,
    width: 420,
    height: 420,
  },
  blobBottom: {
    bottom: -180,
    right: -120,
    width: 460,
    height: 460,
  },
});