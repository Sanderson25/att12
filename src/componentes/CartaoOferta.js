import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function CartaoOferta({ tipoVenda, tipoCompra, valorVenda, valorCompra }) {
  return (
    <View style={estilos.cartao}>
      <View>
        <Text style={estilos.label}>Sell</Text>
        <Text style={estilos.moeda}>{tipoVenda}</Text>
        <Text style={estilos.valor}>{valorVenda}</Text>
      </View>

      <Text style={estilos.seta}>→</Text>

      <View>
        <Text style={estilos.label}>Buy</Text>
        <Text style={estilos.moeda}>{tipoCompra}</Text>
        <Text style={estilos.valor}>{valorCompra}</Text>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  cartao: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 18,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 3,
  },
  label: { color: "#777", fontSize: 14 },
  moeda: { fontSize: 20, fontWeight: "700", color: "#000" },
  valor: { fontSize: 16, color: "#777", marginTop: 4 },
  seta: { fontSize: 24, fontWeight: "700", color: "#000" },
});
