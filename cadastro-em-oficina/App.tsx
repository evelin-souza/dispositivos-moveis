import { useState, useEffect } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

type FormData = {
  nome: string;
  email: string;
  tema: string;
  vagas: string;
  senha: string; 
};

type FormErrors = Partial<Record<keyof FormData, string>>;

function validar(dados: FormData): FormErrors {
  const erros: FormErrors = {};

  // Nome
  if (!dados.nome.trim()) {
    erros.nome = 'Nome é obrigatório.';
  } else if (dados.nome.trim().length < 3) {
    erros.nome = 'Nome deve ter ao menos 3 caracteres.';
  }

  // Email
  if (!dados.email.trim()) {
    erros.email = 'E-mail é obrigatório.';
  } else if (!dados.email.includes('@') || !dados.email.includes('.')) {
    erros.email = 'Informe um e-mail válido.';
  }

  // Tema
  if (!dados.tema.trim()) {
    erros.tema = 'Tema é obrigatório.';
  }

  // Vagas
  const vagasNumero = Number(dados.vagas);
  if (!dados.vagas.trim()) {
    erros.vagas = 'Quantidade de vagas é obrigatória.';
  } else if (Number.isNaN(vagasNumero) || vagasNumero <= 0) {
    erros.vagas = 'Informe um número de vagas maior que zero.';
  }

  // Senha
  if (!dados.senha.trim()) {
    erros.senha = 'Senha é obrigatória.';
  } else if (dados.senha.length < 6) {
    erros.senha = 'Senha deve ter pelo menos 6 caracteres.';
  }

  return erros;
}

export default function App() {
  const [form, setForm] = useState<FormData>({
    nome: '',
    email: '',
    tema: '',
    vagas: '',
    senha: '',
  });

  const [erros, setErros] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false); // ✅ NOVO: Loading state

  // Validação em tempo real para email
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (form.email.trim()) {
        const valido = form.email.includes('@') && form.email.includes('.');
        // Remove erro se email melhorar
        if (valido) {
          setErros(prev => {
            const novosErros = { ...prev };
            delete novosErros.email;
            return novosErros;
          });
        }
      }
    }, 500);
    return () => clearTimeout(timeout);
  }, [form.email]);

  function atualizarCampo(campo: keyof FormData, valor: string) {
    setForm((estadoAnterior) => ({
      ...estadoAnterior,
      [campo]: valor,
    }));
    
    // Remove erro específico deste campo
    setErros((errosAtuais) => {
      const novosErros = { ...errosAtuais };
      delete novosErros[campo];
      return novosErros;
    });
  }

  function limparForm() {
    setForm({ nome: '', email: '', tema: '', vagas: '', senha: '' });
    setErros({});
    setIsSubmitting(false);
    Alert.alert('Limpo!', 'Formulário resetado.');
  }

  async function enviar() {
    const errosEncontrados = validar(form);
    setErros(errosEncontrados);

    if (Object.keys(errosEncontrados).length > 0) {
      Alert.alert(' Erro', 'Corrija os campos em vermelho.');
      return;
    }

    setIsSubmitting(true);

  
    await new Promise(resolve => setTimeout(resolve, 1200));

    setForm({ nome: '', email: '', tema: '', vagas: '', senha: '' });
    setErros({});
    setIsSubmitting(false);


  }
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Cadastro de Participação em Oficina</Text>
      
      <TextInput
        style={[styles.input, erros.nome && styles.inputErro]}
        placeholder="Nome completo"
        value={form.nome}
        onChangeText={(texto) => atualizarCampo('nome', texto)}
        autoCapitalize="words"
      />
      {erros.nome && <Text style={styles.textoErro}>{erros.nome}</Text>}

      <TextInput
        style={[styles.input, erros.email && styles.inputErro]}
        placeholder="E-mail (ex: user@exemplo.com)"
        value={form.email}
        onChangeText={(texto) => atualizarCampo('email', texto)}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
      />
      {erros.email && <Text style={styles.textoErro}>{erros.email}</Text>}

      <TextInput
        style={[styles.input, erros.tema && styles.inputErro]}
        placeholder="Tema da oficina"
        value={form.tema}
        onChangeText={(texto) => atualizarCampo('tema', texto)}
      />
      {erros.tema && <Text style={styles.textoErro}>{erros.tema}</Text>}

      <TextInput
        style={[styles.input, erros.vagas && styles.inputErro]}
        placeholder="Vagas"
        value={form.vagas}
        onChangeText={(texto) => atualizarCampo('vagas', texto)}
        keyboardType="numeric"
        maxLength={5}
      />
      {erros.vagas && <Text style={styles.textoErro}>{erros.vagas}</Text>}

      <TextInput
        style={[styles.input, erros.senha && styles.inputErro]}
        placeholder="Senha (no mínimo 6 caracteres)"
        value={form.senha}
        onChangeText={(texto) => atualizarCampo('senha', texto)}
        secureTextEntry={true}
        autoCapitalize="none"
      />
      {erros.senha && <Text style={styles.textoErro}>{erros.senha}</Text>}

      <View style={styles.botoesContainer}>
        <Pressable 
          style={[
            styles.botao, 
            isSubmitting && styles.botaoLoading
          ]} 
          onPress={enviar}
          disabled={isSubmitting}
        >
          <Text style={styles.botaoTexto}>
            {isSubmitting ? 'Enviando...' : 'Confirmar Cadastro'}
          </Text>
        </Pressable>
        
        <Pressable 
          style={styles.botaoLimpar} 
          onPress={limparForm}
          disabled={isSubmitting}
        >
          <Text style={styles.botaoLimparTexto}>Limpar Formulário</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    padding: 24,
    justifyContent: 'center',
    gap: 16, 
  },
  titulo: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0f172a',
    textAlign: 'center',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 12,
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  inputErro: {
    borderColor: '#ef4444',
    borderWidth: 2,
    backgroundColor: '#fef2f2',
  },
  textoErro: {
    color: '#dc2626',
    fontSize: 13,
    marginTop: 4,
    fontWeight: '500',
  },
  botoesContainer: {
    gap: 12,
    marginTop: 8,
  },
  botao: {
    backgroundColor: '#10b981',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  botaoLoading: {
    backgroundColor: '#059669',
  },
  botaoTexto: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 16,
  },
  botaoLimpar: {
    backgroundColor: '#f8fafc',
    borderWidth: 2,
    borderColor: '#6b7280',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  botaoLimparTexto: {
    color: '#374151',
    fontWeight: '600',
    fontSize: 16,
  },
});