import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import CartScreen from './screens/CartScreen';
import TodoScreen from './screens/TodoScreen';

export default function App() {
  return (
    <Provider store={store}>
      <ScrollView style={styles.mainContainer}>
       
        <View style={styles.section}>
          <Text style={styles.headerText}>10.1</Text>
          <CartScreen />
        </View>

        <View style={styles.divider} />

        <View style={styles.section}>
          <Text style={styles.headerText}>10.2</Text>
          <TodoScreen />
        </View>

      </ScrollView>
    </Provider>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  section: {
    backgroundColor: '#ffffff',
    margin: 10,
    padding: 10,
    borderRadius: 10,
    flexGrow: 1, 
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
    textAlign: 'center',
  },
  divider: {
    height: 3,
    backgroundColor: '#ccc',
    marginHorizontal: 20,
    marginVertical: 10,
  }
});