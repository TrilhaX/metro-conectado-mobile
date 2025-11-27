import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, TextInput } from "react-native";

export default function SplashScreen({ navigation }) {
  return (
    <View style={styles.container}>
      
      <View style={styles.searchBox}>
        <TextInput
          style={styles.searchInput}
          placeholder="Qual a sua próxima estação..."
          placeholderTextColor="#fff"
        />
        <TouchableOpacity style={styles.searchBtn}>
          <Text style={{ color: "white", fontWeight: "bold" }}>🔍</Text>
        </TouchableOpacity>
      </View>

      <Image
        source={require("../imgs/width_1024.webp")}
        style={styles.mapImage}
      />

      <View style={styles.card}>
        <View style={styles.col}>
          <Text style={styles.cardLabel}>TEMPO DE LOTAÇÃO</Text>
          <Text style={styles.cardValue}>45 MIN</Text>
        </View>

        <View style={styles.col}>
          <Text style={styles.cardLabel}>AVALIAR PRECISÃO</Text>
          <Text style={styles.cardValue}>⭐ 4.8</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.goButton}>
        <Text style={styles.goText}>VAMOS!</Text>
      </TouchableOpacity>

      <View style={styles.navBar}>
        <Text style={styles.navIcon}>🏠</Text>
        <Text style={styles.navIcon}>⚡</Text>
        <Text style={styles.navIcon}>👤</Text>
        <Text style={styles.navIcon}>⚙️</Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1fa89c",
    alignItems: "center",
    paddingTop: 40
  },

  searchBox: {
    flexDirection: "row",
    backgroundColor: "#157f73",
    borderRadius: 30,
    padding: 10,
    width: "85%",
    alignItems: "center"
  },

  searchInput: {
    flex: 1,
    color: "white",
    paddingLeft: 10
  },

  searchBtn: {
    backgroundColor: "#0d5c51",
    padding: 10,
    borderRadius: 20
  },

  mapImage: {
    width: "100%",
    height: 300,
    resizeMode: "cover",
    marginTop: 20
  },

  card: {
    backgroundColor: "#0b7566",
    width: "90%",
    borderRadius: 20,
    padding: 20,
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-between"
  },

  col: { alignItems: "center" },
  cardLabel: {
    color: "white",
    fontSize: 14,
    fontWeight: "bold"
  },

  cardValue: {
    color: "white",
    fontSize: 20,
    marginTop: 5,
    fontWeight: "bold"
  },

  goButton: {
    backgroundColor: "#00e5c0",
    padding: 12,
    borderRadius: 20,
    width: "50%",
    alignItems: "center",
    marginTop: 20
  },

  goText: {
    color: "#00443c",
    fontWeight: "bold"
  },

  navBar: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: "#0b7566",
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 15
  },

  navIcon: {
    color: "white",
    fontSize: 26
  }
});
