import axios from "axios";

export const api = axios.create({
  baseURL: "https://economia.awesomeapi.com.br/json",
});

export const buscarMoedas = async () => {
  const resposta = await api.get("/all");
  return resposta.data;
};