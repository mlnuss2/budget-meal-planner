import { StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Budget Meal Planner</Text>

      <Text style={styles.description}>
        Build a weekly meal plan around your budget and local grocery sales.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    marginBottom: 12,
  },
  description: {
    maxWidth: 500,
    fontSize: 17,
    lineHeight: 25,
    textAlign: "center",
  },
});