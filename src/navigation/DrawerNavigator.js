import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';

import TransactionScreen from '../screens/TransactionScreen';
import DashboardScreen from '../screens/DashboardScreen';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name="Transaction" component={TransactionScreen} />
      <Drawer.Screen name="Dashboard" component={DashboardScreen} />
    </Drawer.Navigator>
  );
}