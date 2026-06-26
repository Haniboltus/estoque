import { View, Text, StyleSheet } from "react-native";

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Controle de Estoque</Text>
      <Text style={styles.subtitulo}>Use o menu abaixo para navegar pelo sistema.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#f8f9fa", padding: 20 },
  titulo: { fontSize: 24, fontWeight: "bold", color: "#333", marginBottom: 10 },
  subtitulo: { fontSize: 16, color: "#666", textAlign: "center" },
});
