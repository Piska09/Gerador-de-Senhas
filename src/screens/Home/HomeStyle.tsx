import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: "#3CB371",
    alignItems: "center",
  },

  logoContainer: {
    width: 180,
    height: 180,
    resizeMode: "contain",
    marginVertical: 20,
    marginTop: 150,
  },

  inputContainer: {
    width: "80%",
    flexDirection: "column",
    alignItems: "center",
    marginTop: 100,
  },
});

export default styles;