import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function CartaoPequeno({ data, venda, compra, valorVenda, valorCompra, style }) {
  return (
    <View style={[estilos.cartao, style]}>
      <Text style={estilos.data}>{data}</Text>
      <View style={estilos.linha}>
        <View>
          <Text style={estilos.label}>Sell</Text>
          <Text style={estilos.moeda}>{venda}</Text>
          <Text style={estilos.valor}>{valorVenda}</Text>
        </View>
        <Text style={estilos.seta}>→</Text>
        <View>
          <Text style={estilos.label}>Buy</Text>
          <Text style={estilos.moeda}>{compra}</Text>
          <Text style={estilos.valor}>{valorCompra}</Text>
        </View>
      </View>
    </View>
  );
}


const estilos = StyleSheet.create({
  cartao: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    marginRight: 12,
    width: 200,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  data: { fontSize: 14, color: "#666", marginBottom: 10 },
  linha: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  label: { color: "#777", fontSize: 13 },
  moeda: { fontSize: 18, fontWeight: "700", color: "#000" },
  valor: { fontSize: 14, color: "#777", marginTop: 3 },
  seta: { fontSize: 22, fontWeight: "700", color: "#000" },
});
