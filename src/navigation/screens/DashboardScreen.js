import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function DashboardScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>

      <Button title="Daily Expense" onPress={() => navigation.navigate('DailyExpense')} />
      <Button title="Monthly Expense" onPress={() => navigation.navigate('MonthlyExpense')} />
      <Button title="Income" onPress={() => navigation.navigate('Income')} />
      <Button title="Bills" onPress={() => navigation.navigate('Bills')} />
      <Button title="Goals" onPress={() => navigation.navigate('Goals')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 26, marginBottom: 20 }
});