import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function SignupScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [erro, setErro] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async () => {
    setErro('');
    setIsLoading(true);

    if (senha !== confirmarSenha) {
      setErro("As senhas não coincidem.");
      setIsLoading(false);
      return;
    }

    if (senha.length < 8 || senha.length > 16) {
      setErro("A senha deve ter entre 8 e 16 caracteres.");
      setIsLoading(false);
      return;
    }

    try {
      const novoUsuario = {
        nome: username,
        email,
        telefone,
        senha
      };

      const response = await fetch(
        'https://backend-metro-conectado.onrender.com/auth/register',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(novoUsuario)
        }
      );

      if (response.ok) {
        navigation.navigate("Login");
      } else {
        const data = await response.json();
        setErro(data.message || "Erro ao registrar.");
      }
    } catch (err) {
      console.error(err);
      setErro("Erro no servidor.");
    }

    setIsLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CADASTRO</Text>

      <TextInput
        placeholder="Nome de Usuário"
        value={username}
        onChangeText={setUsername}
        style={styles.input}
      />

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

      <TextInput
        placeholder="Telefone"
        value={telefone}
        onChangeText={setTelefone}
        style={styles.input}
      />

      <TextInput
        placeholder="Senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
        style={styles.input}
      />

      <TextInput
        placeholder="Confirmar Senha"
        secureTextEntry
        value={confirmarSenha}
        onChangeText={setConfirmarSenha}
        style={styles.input}
      />

      {erro ? <Text style={styles.error}>{erro}</Text> : null}

      <TouchableOpacity style={styles.button} onPress={handleRegister} disabled={isLoading}>
        <Text style={styles.buttonText}>
          {isLoading ? "Registrando..." : "Cadastrar"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Login")}>
        <Text style={styles.link}>Já tem conta?</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 30, backgroundColor: '#0f9d8a' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 30, textAlign: 'center', color: 'white' },
  input: { backgroundColor: 'white', padding: 10, borderRadius: 10, marginBottom: 15 },
  button: { backgroundColor: '#00ffd5', padding: 15, alignItems: 'center', borderRadius: 10 },
  buttonText: { fontSize: 18, fontWeight: 'bold' },
  link: { color: '#fff', marginTop: 10, textAlign: 'center' },
  error: { color: 'red', textAlign: 'center', marginBottom: 10 },
});
