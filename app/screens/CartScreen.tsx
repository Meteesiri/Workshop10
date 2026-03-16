import React, { useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, clearCart, removeItem } from '../redux/cartSlice';
import { AppDispatch, RootState } from '../redux/store';

const CartScreen = () => {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [price, setPrice] = useState('');

  const cartItems = useSelector((state: RootState) => state.cart.items);
  const totalAmount = useSelector((state: RootState) => state.cart.totalAmount);
  const dispatch = useDispatch<AppDispatch>();

  const handleAddItem = () => {
    if (name && quantity && price) {
      dispatch(addItem({
        id: Math.random().toString(), 
        name,
        quantity: parseInt(quantity),
        price: parseFloat(price)
      }));
      setName(''); setQuantity(''); setPrice('');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput style={styles.input} placeholder="ชื่อสินค้า" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="จำนวน" value={quantity} onChangeText={setQuantity} keyboardType="numeric" />
      <TextInput style={styles.input} placeholder="ราคา" value={price} onChangeText={setPrice} keyboardType="numeric" />
      
      <Button title="เพิ่มลงตะกร้า" onPress={handleAddItem} />

      <FlatList
        data={cartItems}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <Text>{item.name} x{item.quantity} ราคาต่อจำนวน {item.price} บาท</Text>
            <Button title="ลบ" onPress={() => dispatch(removeItem(item.id))} />
          </View>
        )}
      />

      <Text style={styles.totalText}>ยอดรวม: {totalAmount} บาท</Text>
      <Button title="ล้างตะกร้า" onPress={() => dispatch(clearCart())} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, marginBottom: 10 },
  itemRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, marginTop: 10 },
  totalText: { fontSize: 18, fontWeight: 'bold', marginVertical: 10 }
});

export default CartScreen;