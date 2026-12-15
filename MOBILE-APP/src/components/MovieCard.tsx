import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from '../app/styles';

interface MovieCardProps {
  movie: {
    id: string;
    title: string;
    rating: number;
    year: number;
    genre: string;
  };
}

const MovieCard = ({ movie }: MovieCardProps) => (
  <TouchableOpacity style={styles.card}>
    <View style={styles.cardContent}>
      <View style={styles.cardHeader}>
        <Text style={styles.movieTitle}>{movie.title}</Text>
        <Text style={styles.movieYear}>{movie.year}</Text>
      </View>
      <Text style={styles.movieGenre}>{movie.genre}</Text>
      <View style={styles.ratingContainer}>
        <Text style={styles.ratingLabel}>⭐ Рейтинг:</Text>
        <Text style={styles.ratingValue}>{movie.rating.toFixed(1)}</Text>
      </View>
    </View>
  </TouchableOpacity>
);

export default MovieCard;