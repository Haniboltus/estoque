import { useContext } from "react";
import { View, Text, FlatList, Button, StyleSheet } from "react-native";
import { EstoqueContext } from "../../Context/Livro";

export default function ListaScreen() {
  const { produtos, removerProduto } = useContext(EstoqueContext);

  return (
    <View style={styles.container}>
      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.titulo}>Item: {item.nome}</Text>
            <Text>Categoria: {item.categoria}</Text>
            <Text>Quantidade: {item.quantidade}</Text>
            <Text>Preço: R$ {item.preco}</Text>
            <View style={styles.buttonContainer}>
              <Button title="Remover / Dispensar" onPress={() => removerProduto(item.id)} color="#DC3545" />
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#f8f9fa' },
  card: { borderWidth: 1, padding: 15, marginBottom: 12, borderRadius: 8, borderColor: '#dee2e6', backgroundColor: '#fff', gap: 6 },
  titulo: { fontWeight: 'bold', fontSize: 16, marginBottom: 4 },
  buttonContainer: { marginTop: 8 }
});
