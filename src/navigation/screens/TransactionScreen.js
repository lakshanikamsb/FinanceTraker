import React, { useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet } from 'react-native';

export default function TransactionScreen() {
  const [amount, setAmount] = useState('');
  const [list, setList] = useState([]);

  const addExpense = () => {
    setList([...list, { id: Date.now().toString(), amount }]);
    setAmount('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Transactions</Text>

      <TextInput
        placeholder="Enter amount"
        value={amount}
        onChangeText={setAmount}
        style={styles.input}
      />

      <Button title="Add Expense" onPress={addExpense} />

      <FlatList
        data={list}
        renderItem={({ item }) => (
          <Text style={styles.item}>₹ {item.amount}</Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, marginBottom: 10 },
  input: { borderWidth: 1, marginBottom: 10, padding: 10 },
  item: { fontSize: 18, padding: 5 }
});