import { View, Text, StyleSheet } from "react-native";

export default function Sobre() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Sobre o App</Text>
      <Text style={styles.texto}>Aplicativo de Controle de Estoque desenvolvido em React Native utilizando BottomTabNavigator e Context API.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#f8f9fa", padding: 20 },
  titulo: { fontSize: 20, fontWeight: "bold", color: "#333", marginBottom: 10 },
  texto: { fontSize: 16, color: "#555", textAlign: "center" },
});
