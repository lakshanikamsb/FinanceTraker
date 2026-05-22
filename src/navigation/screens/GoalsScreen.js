import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function GoalsScreen() {
  const [goal, setGoal] = useState("");
  const [saved, setSaved] = useState("");
  const [message, setMessage] = useState("");

  const checkGoal = () => {
    const g = parseFloat(goal);
    const s = parseFloat(saved);

    if (isNaN(g) || isNaN(s)) return;

    if (s >= g) {
      setMessage("🎉 Goal Achieved!");
    } else {
      setMessage("❌ Goal not achieved");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Savings Goals</Text>

      <TextInput
        placeholder="Goal Amount"
        keyboardType="numeric"
        style={styles.input}
        onChangeText={setGoal}
      />

      <TextInput
        placeholder="Saved Amount"
        keyboardType="numeric"
        style={styles.input}
        onChangeText={setSaved}
      />

      <Button title="Check Goal" onPress={checkGoal} />

      <Text style={styles.result}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 26, marginBottom: 20 },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
  },
  result: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: "bold",
  },
});