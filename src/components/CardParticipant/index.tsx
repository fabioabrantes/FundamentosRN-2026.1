import { Text, View } from "react-native";

import { ButtonCustom } from "../ButtonCustom";

import { styles } from "./styles";

type UserProps = {
  id: number;
  name: string;
};

type Props = {
  user: UserProps;
  openModal: (user:UserProps) => void;
};
export function CardParticipant({ user, openModal }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.textNameParticipant}>{user.name}</Text>
      <ButtonCustom
        iconName="trash-2"
        variant="secondary"
        onPress={() => openModal(user)}
      />
    </View>
  );
}
