import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TextInput, FlatList } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import axios from "axios";
import CartaoPequeno from "../componentes/CartaoPequeno";
import CartaoOferta from "../componentes/CartaoOferta";
import BarraInferior from "../componentes/BarraInferior";

export default function TelaInicial() {
  const [busca, setBusca] = useState("");
  const [dados, setDados] = useState([]);

  useEffect(() => {
    async function carregarDados() {
      try {
        const res = await axios.get("https://economia.awesomeapi.com.br/json/all");
        const lista = Object.values(res.data).map((item) => ({
          tipoVenda: item.code || "",
          tipoCompra: item.codein || "",
          valorVenda: item.bid || "",
          valorCompra: item.ask || "",
        }));
        setDados(lista);
      } catch (err) {
        console.log(err);
      }
    }
    carregarDados();
  }, []);

  const dadosPequenos = [
    { id: 1, data: "21 July", venda: "AOA", compra: "USD", valorVenda: "KZ 600,000", valorCompra: "$1,000" },
    { id: 2, data: "19 July", venda: "AOA", compra: "USD", valorVenda: "KZ 620,000", valorCompra: "$1,050" },
    { id: 3, data: "17 July", venda: "EUR", compra: "USD", valorVenda: "€1,000", valorCompra: "$1,200" },
  ];

  // Filtra os dados da lista vertical com base na busca
  const dadosFiltrados = dados.filter((item) => {
    const venda = item.tipoVenda.toLowerCase();
    const compra = item.tipoCompra.toLowerCase();
    const termo = busca.toLowerCase();
    return venda.includes(termo) || compra.includes(termo);
  });

  return (
    <View style={estilos.container}>
      {/* Cabeçalho */}
      <View style={estilos.topo}>
        <Text style={estilos.titulo}>My Bids</Text>
        <Text style={estilos.link}>View all</Text>
      </View>

      {/* Lista horizontal dos cards pequenos */}
      <FlatList
        data={dadosPequenos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => (
          <CartaoPequeno
            {...item}
            style={{
              marginLeft: index === 0 ? 20 : 0,
              marginRight: index === dadosPequenos.length - 1 ? 20 : 12,
            }}
          />
        )}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingVertical: 10 }}
        style={{ marginVertical: 20, height: 160 }} // altura fixa para os cards
      />

      {/* Campo de busca */}
      <View style={estilos.campoBusca}>
        <Icon name="search-outline" size={20} color="#666" />
        <TextInput
          placeholder="Search"
          value={busca}
          onChangeText={setBusca}
          style={estilos.input}
        />
        <Icon name="options-outline" size={20} color="#666" />
      </View>

      {/* Lista vertical principal */}
      <FlatList
        data={dadosFiltrados}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <CartaoOferta {...item} />}
        showsVerticalScrollIndicator={false}
        style={{ flex: 1, marginBottom: 80 }} // ocupa o resto da tela
      />

      <BarraInferior />
    </View>
  );
}

const estilos = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F6FF", paddingHorizontal: 20, paddingTop: 50 },
  topo: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  titulo: { fontSize: 26, fontWeight: "bold", color: "#000" },
  link: { fontSize: 16, color: "#666" },
  campoBusca: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EFEAFF",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 10,
    marginBottom: 20,
  },
  input: { flex: 1, fontSize: 16, marginHorizontal: 10 },
});
