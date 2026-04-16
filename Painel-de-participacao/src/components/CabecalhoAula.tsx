import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface CabecalhoProps {
  titulo: string;
  subtitulo: string;
}

export default function CabecalhoAula({ titulo, subtitulo }: CabecalhoProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{titulo}</Text>
      <Text style={styles.subtitulo}>{subtitulo}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    alignItems: 'center',
    backgroundColor: '#f4e9ff',
    borderRadius: 8,
    marginBottom: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitulo: {
    fontSize: 16,
    color: '#666',
  },
});