import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalContainer: {
    width: "80%",
    backgroundColor: "#F2F2F2",
    borderRadius: 14,
    paddingTop: 20,
  },

  modalTitle: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    color: "#333",
  },

  modalText: {
    textAlign: "center",
    marginTop: 8,
    marginBottom: 20,
    color: "#333",
  },

  divider: {
    height: 1,
    backgroundColor: "#3C3C43",
  },

  modalActions: {
    flexDirection: "row",
    height: 45,
  },

  button: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  buttonYes: {
    backgroundColor:"#BBBBBB"
  },

  cancelText: {
    color: "#007AFF",
  },

  confirmText: {
    color: "#007AFF",
  },

  verticalDivider: {
    width: 1,
    backgroundColor: "#3C3C43",
  },
});
