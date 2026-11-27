import { ActivityIndicator, View, StyleSheet } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <ActivityIndicator accessibilityLabel="Comprobando sesión" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
