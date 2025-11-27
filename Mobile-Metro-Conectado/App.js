import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from './screens/loginscreen';
import SignupScreen from './screens/registerscreen';
import SplashScreen from './screens/SplashScreen';
import { View, Text, TouchableOpacity, TextInput, StyleSheet, ScrollView, Image } from 'react-native';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Info" component={InfoScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="Splash" component={SplashScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

function HomeScreen({ navigation }) {
  return (
    <View style={styles.homeContainer}>
      <View style={styles.topBar}></View>

      <View style={styles.illustrationBox}>
        <Image
          source={require('./imgs/image.png')}
          style={{ width: 400, height: 300, resizeMode: 'contain' }}
        />
      </View>

      <View style={styles.homeContent}>
        <Text style={styles.title}>METRÔ +</Text>
        <Text style={styles.title}>CONECTADO</Text>
        <Text style={styles.subtitle}>Serviço de alerta para congestionamento de metrôs</Text>

        <TouchableOpacity style={styles.startButton} onPress={() => navigation.navigate('Info')}>
          <Text style={styles.startText}>VAMOS COMEÇAR!</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function InfoScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.infoContainer}>
      <Text style={styles.headerBadge}>METRÔ+CONECTADO</Text>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>LOREM IPSULOM</Text>
        <Text style={styles.infoText}>
          Lorem Ipsum is simply dummy text of the printing and typesetting industry...
        </Text>
      </View>

      <TouchableOpacity style={styles.outlineButton} onPress={() => navigation.navigate('Login')}>
        <Text style={styles.outlineText}>LOGIN</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.fillButton} onPress={() => navigation.navigate('Signup')}>
        <Text style={styles.fillText}>CADASTRAR</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}



const styles = StyleSheet.create({
  homeContainer: {
    flex: 1,
    backgroundColor: '#e6f7f5'
  },
  topBar: {
    height: 60
  },
  illustrationBox: {
    alignItems: 'center'
  },
  homeContent: {
    flex: 1,
    backgroundColor: '#1fa89c',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 30
  },
  title: {
    color: 'white',
    fontSize: 32,
    fontWeight: 'bold'
  },
  subtitle: {
    color: 'white',
    marginTop: 10
  },
  startButton: {
    backgroundColor: '#0b7566',
    padding: 15,
    borderRadius: 30,
    marginTop: 30,
    alignItems: 'center'
  },
  startText: { color: 'white', fontWeight: 'bold' },
  infoContainer: {
    flexGrow: 1,
    backgroundColor: '#1fa89c',
    padding: 20
  },
  headerBadge: {
    textAlign: 'center',
    backgroundColor: '#1db8aa',
    padding: 10,
    borderRadius: 20,
    color: 'white',
    fontWeight: 'bold'
  },
  infoCard: {
    backgroundColor: '#1db8aa',
    marginTop: 20,
    padding: 20,
    borderRadius: 20
  },
  infoTitle: { fontSize: 22, color: 'white', fontWeight: 'bold' },
  infoText: { color: 'white', marginTop: 10 },

  outlineButton: {
    borderWidth: 2,
    borderColor: 'white',
    padding: 15,
    borderRadius: 30,
    marginTop: 30,
    alignItems: 'center'
  },
  outlineText: { color: 'white', fontWeight: 'bold' },

  fillButton: {
    backgroundColor: '#00e5c0',
    padding: 15,
    borderRadius: 30,
    marginTop: 20,
    alignItems: 'center'
  },
  fillText: { color: '#00443c', fontWeight: 'bold' },

  formContainer: {
    flex: 1,
    backgroundColor: '#1fa89c',
    padding: 30,
    justifyContent: 'center'
  },
  formTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 40
  },
  input: {
    backgroundColor: '#0b7566',
    padding: 12,
    borderRadius: 20,
    marginBottom: 15,
    color: 'white'
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20
  },
  checkMark: { color: 'white', marginRight: 5 },
  checkLabel: { color: 'white' },

  link: {
    marginTop: 20,
    color: 'white',
    textAlign: 'center'
  }
});
