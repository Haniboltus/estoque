import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import CadastroScreen from "./Cadastro";
import ListaScreen from "./Lista";
import SobreScreen from "./Sobre";

const Tab = createBottomTabNavigator();

export default function TabRoutes() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Cadastrar" component={CadastroScreen} />
      <Tab.Screen name="Lista" component={ListaScreen} />
      <Tab.Screen name="Sobre" component={SobreScreen} />
    </Tab.Navigator>
  );
}