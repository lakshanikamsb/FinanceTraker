import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, FlatList } from "react-native";

export default function BillsScreen() {
  const [billName, setBillName] = useState("");
  const [amount, setAmount] = useState("");
  const [list, setList] = useState([]);

  const addBill = () => {
    if (!billName || !amount) return;

    setList([
      ...list,
      { id: Date.now().toString(), name: billName, amount }
    ]);

    setBillName("");
    setAmount("");
  };

  const removeBill = (id) => {
    setList(list.filter(item => item.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bills</Text>

      <TextInput
        placeholder="Bill Name"
        style={styles.input}
        value={billName}
        onChangeText={setBillName}
      />

      <TextInput
        placeholder="Amount"
        keyboardType="numeric"
        style={styles.input}
        value={amount}
        onChangeText={setAmount}
      />

      <Button title="Add Bill" onPress={addBill} />

      <FlatList
        data={list}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.bill}>
            <Text>{item.name} - ₹{item.amount}</Text>
            <Button title="Delete" onPress={() => removeBill(item.id)} />
          </View>
        )}
      />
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
  bill: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    marginTop: 10,
    borderWidth: 1,
  },
});