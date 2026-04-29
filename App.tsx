import {Roboto_400Regular,Roboto_700Bold, useFonts} from "@expo-google-fonts/roboto";
import { RegisterUser } from "./src/screens/RegisterUser";

export default function App() {

  const [fontsLoaded] = useFonts({
    Roboto_400Regular,
    Roboto_700Bold,
  });
  
  if (!fontsLoaded) {
    return null;
  }
  return <RegisterUser />;
}
