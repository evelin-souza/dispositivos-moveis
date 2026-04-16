import React, { useState } from 'react';
import { StyleSheet, View, Text, StatusBar } from 'react-native';
import CabecalhoAula from './src/components/CabecalhoAula';
import CardParticipacao from './src/components/CardParticipacao';

export default function App() {
  const [participacoes, setParticipacoes] = useState(0);
  const [nome] = useState('Evelin Souza');

  const getMensagemFeedback = () => {
    if (participacoes === 0) return "Vamos começar?";
    if (participacoes >= 1 && participacoes <= 3) return "Boa participação!";
    return "Excelente ritmo hoje!";
  };

  const incrementar = () => setParticipacoes(participacoes + 1);
  const decrementar = () => setParticipacoes(participacoes - 1);
  const zerar = () => setParticipacoes(0);

  return (
    <View style={styles.container}>
      <CabecalhoAula 
        titulo="Aula 09.04.2026" 
        subtitulo="Controle de Engajamento" 
      />

      <CardParticipacao 
        nome={nome}
        participacoes={participacoes} 
      />

      <Text style={styles.feedback}>{getMensagemFeedback()}</Text>

      <View style={styles.buttonContainer}>
        <Text style={[styles.button, styles.btnIncrement]} onPress={incrementar}>
          Adicionar Participação
        </Text>

        <Text style={[styles.button, styles.btnDecrement]} onPress={decrementar}>
          Remover Participação
        </Text>

        <Text style={[styles.button, styles.btnReset]} onPress={zerar}>
          Zerar Contador
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e8e0ff',
    paddingHorizontal: 20,
    paddingTop: 60, // Espaçamento fixo para evitar a barra de status
    justifyContent: 'center',
  },
  feedback: {
    fontSize: 18,
    textAlign: 'center',
    marginVertical: 30,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  buttonContainer: {
    gap: 12,
  },
  button: {
    padding: 15,
    borderRadius: 8,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
    overflow: 'hidden', 
  },
  btnIncrement: {
    backgroundColor: '#7cffb3',
    color: '#00b530',
  },
  btnDecrement: {
    backgroundColor: '#fdd28d',
    color: '#b55b00',
  },
  btnReset: {
    backgroundColor: '#ff7667',
    color: '#b70000',
  },
});