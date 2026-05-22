import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function MonthlyExpenseScreen() {
  const [expense, setExpense] = useState("");
  const [previousExpense, setPreviousExpense] = useState(0);
  const [message, setMessage] = useState("");

  const calculate = () => {
    const current = parseFloat(expense);

    if (isNaN(current)) return;

    const diff = current - previousExpense;

    if (diff > 0) {
      setMessage(`You spent ₹${diff} more than last month`);
    } else if (diff < 0) {
      setMessage(`You saved ₹${Math.abs(diff)} compared to last month`);
    } else {
      setMessage("Same spending as last month");
    }

    setPreviousExpense(current);
    setExpense("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Monthly Expense</Text>

      <TextInput
        placeholder="Enter this month expense"
        keyboardType="numeric"
        style={styles.input}
        value={expense}
        onChangeText={setExpense}
      />

      <Button title="Calculate" onPress={calculate} />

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
    borderRadius: 8,
  },
  result: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: "bold",
  },
});