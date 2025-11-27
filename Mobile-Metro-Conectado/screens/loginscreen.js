import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');

  const handleLogin = async () => {
    setErro('');

    try {
      const response = await fetch(
        'https://backend-metro-conectado.onrender.com/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email, senha }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setErro(data.message || 'Erro ao fazer login');
        return;
      }

      await AsyncStorage.setItem("sessionUser", JSON.stringify(data));
      navigation.navigate("Splash");
    } catch (err) {
      console.error(err);
      setErro("Erro ao conectar com o servidor.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>LOGIN</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

      <TextInput
        placeholder="Senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
        style={styles.input}
      />

      {erro ? <Text style={styles.error}>{erro}</Text> : null}

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
        <Text style={styles.link}>Não tenho conta</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Recover")}>
        <Text style={styles.link}>Esqueceu a senha?</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 30, backgroundColor: '#0f9d8a' },
  title: { fontSize: 32, fontWeight: 'bold', marginBottom: 30, textAlign: 'center', color: 'white' },
  input: { backgroundColor: 'white', padding: 10, borderRadius: 10, marginBottom: 15 },
  button: { backgroundColor: '#00ffd5', padding: 15, alignItems: 'center', borderRadius: 10 },
  buttonText: { fontSize: 18, fontWeight: 'bold' },
  link: { color: '#fff', marginTop: 10, textAlign: 'center' },
  error: { color: 'red', textAlign: 'center', marginBottom: 10 },
});
