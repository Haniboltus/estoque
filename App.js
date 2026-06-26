import { NavigationContainer } from "@react-navigation/native";
import { EstoqueProvider } from "./Context/Estoque";
import TabNavigator from "./src/estoques/TabNavigator";

export default function App() {
  return (
    <EstoqueProvider>
      <NavigationContainer>
        <TabNavigator />
      </NavigationContainer>
    </EstoqueProvider>
  );
}
