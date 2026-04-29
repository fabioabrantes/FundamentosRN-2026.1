import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#18181B",
    paddingHorizontal: 24,
    paddingTop: 32,
  },
  header: {
    gap: 8,
    marginTop: 32,
    marginBottom: 54,
  },
  title: {
    color: "#00A63E",
    fontSize: 36,
    fontWeight: "bold",
  },
  date: {
    color: "#fff",
    fontSize: 16,
  },
  form: {
    flexDirection: "row",
    marginBottom: 32,
    gap: 6,
    alignItems: "center",
  },
  titleListUser: {
    color: "#FE9A00",
    marginBottom: 20,
    fontSize: 30,
    fontWeight: "bold",
  },
   listParticipant: {
    gap: 10,
  },
  textListEmpty: {
    textAlign: "center",
    color: "#F4F4F5",
    fontSize: 20,
  },
});
