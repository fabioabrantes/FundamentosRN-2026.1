import { Text, View } from "react-native";

import { ButtonCustom } from "../../components/ButtonCustom";
import { styles } from "./styles";
export function Login() {
  return (
    <View style={styles.container}>
      <ButtonCustom iconName="user-plus" variant="primary" />
      <ButtonCustom iconName="trash-2" variant="secondary" />
    </View>
  );
}
