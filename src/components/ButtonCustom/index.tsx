import { TouchableOpacity, TouchableOpacityProps } from "react-native";
import Feather from "expo/node_modules/@expo/vector-icons/Feather";

import { styles } from "./styles";

type Props = TouchableOpacityProps & {
  variant: "primary" | "secondary";
  iconName: "trash-2" | "user-plus";
};
export function ButtonCustom({ variant, iconName, ...rest }: Props) {
  const colorCustomButton = variant === "primary" ? "#00A63E" : "#EC1F1F";

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: colorCustomButton }]}
      activeOpacity={0.7}
      {...rest}
    >
      {iconName === "user-plus" ? (
        <Feather name={iconName} size={24} color="#F4F4F5" />
      ) : (
        <Feather name={iconName} size={24} color="#F4F4F5" />
      )
      }
    </TouchableOpacity>
  );
}
