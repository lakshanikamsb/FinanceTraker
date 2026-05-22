import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function IncomeScreen() {
  const [income, setIncome] = useState("");
  const [expense, setExpense] = useState("");
  const [remaining, setRemaining] = useState(null);

  const calculate = () => {
    const inc = parseFloat(income);
    const exp = parseFloat(expense);

    if (isNaN(inc) || isNaN(exp)) return;

    setRemaining(inc - exp);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Income Tracker</Text>

      <TextInput
        placeholder="Monthly Income"
        keyboardType="numeric"
        style={styles.input}
        onChangeText={setIncome}
      />

      <TextInput
        placeholder="Total Expense"
        keyboardType="numeric"
        style={styles.input}
        onChangeText={setExpense}
      />

      <Button title="Calculate Remaining" onPress={calculate} />

      {remaining !== null && (
        <Text style={styles.result}>
          Remaining Amount: ₹{remaining}
        </Text>
      )}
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
    fontSize: 18,
    fontWeight: "bold",
  },
});