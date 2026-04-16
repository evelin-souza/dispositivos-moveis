import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface CardProps {
  nome: string;
  participacoes: number;
}

export default function CardParticipacao({ nome, participacoes }: CardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>Aluno:</Text>
      <Text style={styles.nome}>{nome}</Text>
      
      <View style={styles.badge}>
        <Text style={styles.countText}>{participacoes} participações</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#f4e9ff',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  label: {
    fontSize: 14,
    color: '#888',
    textTransform: 'uppercase',
  },
  nome: {
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 10,
  },
  badge: {
    backgroundColor: '#4ae2a0',
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 20,
  },
  countText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});