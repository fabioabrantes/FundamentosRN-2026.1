import { Text, TouchableOpacity, View, Modal, ModalProps } from "react-native";

import { styles } from "./styles";

type UserProps = {
  id: number;
  name: string;
};
type ModalPropsCustom = ModalProps & {
  selectedUser: UserProps | null;
  setModalVisible: (visible: boolean) => void;
  confirmRemove: () => void;
};
export function ModalCustom({
  selectedUser,
  setModalVisible,
  confirmRemove,
  ...rest
}: ModalPropsCustom) {
  return (
    <Modal transparent animationType="fade" {...rest}>
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>Remover</Text>

          <Text style={styles.modalText}>Remover o {selectedUser?.name}</Text>

          <View style={styles.divider} />

          <View style={styles.modalActions}>
            <TouchableOpacity
              style={styles.button}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.cancelText}>Não</Text>
            </TouchableOpacity>

            <View style={styles.verticalDivider} />

            <TouchableOpacity
              style={[styles.button, styles.buttonYes]}
              onPress={confirmRemove}
            >
              <Text style={styles.confirmText}>Sim</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}
