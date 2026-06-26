import { useContext, useState } from "react";
import { View, TextInput, Button, Alert, StyleSheet } from "react-native";
import { EstoqueContext } from "../../Context/Livro";

export default function Cadastro() {
  const { adicionarProduto } = useContext(EstoqueContext);

  const [nome, setNome] = useState("");
  const [categoria, setCategoria] = useState("");
  const [quantidade, setQuantidade] = useState("");
  const [preco, setPreco] = useState("");

  function cadastrar() {
    if (!nome.trim() || !categoria.trim() || !quantidade.trim() || !preco.trim()) {
      Alert.alert("Erro", "Preencha todos os campos.");
      return;
    }

    adicionarProduto({
      id: Date.now().toString(),
      nome,
      categoria,
      quantidade,
      preco,
    });

    setNome("");
    setCategoria("");
    setQuantidade("");
    setPreco("");
    Alert.alert("Sucesso", "Produto cadastrado com sucesso!");
  }

  return (
    <View style={styles.container}>
      <TextInput placeholder="Nome do Produto" value={nome} onChangeText={setNome} style={styles.input} />
      <TextInput placeholder="Categoria" value={categoria} onChangeText={setCategoria} style={styles.input} />
      <TextInput placeholder="Quantidade" value={quantidade} onChangeText={setQuantidade} keyboardType="numeric" style={styles.input} />
      <TextInput placeholder="Preço (R$)" value={preco} onChangeText={setPreco} keyboardType="numeric" style={styles.input} />
      <Button title="Salvar / Cadastrar" onPress={cadastrar} color="#007BFF" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, gap: 12, justifyContent: "center" },
  input: { borderWidth: 1, padding: 12, borderRadius: 6, borderColor: '#ccc', backgroundColor: '#fff' },
});
