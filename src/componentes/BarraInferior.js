import React from "react";
import { View, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

export default function BarraInferior() {
  return (
    <View style={estilos.container}>
      <Icon name="home-outline" size={24} color="#888" />
      <Icon name="sync-outline" size={24} color="#6C63FF" />
      <Icon name="settings-outline" size={24} color="#888" />
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 6,
  },
});
