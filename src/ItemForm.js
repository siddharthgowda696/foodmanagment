import React, { useState, useEffect } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { CATEGORIES, parseDate, todayString } from './utils';

// Add / edit form shown as a modal. `item` is null when adding.
export default function ItemForm({ visible, item, onSave, onClose }) {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [category, setCategory] = useState('Other');
  const [expiry, setExpiry] = useState(todayString());

  useEffect(() => {
    if (visible) {
      setName(item ? item.name : '');
      setQuantity(item ? String(item.quantity) : '1');
      setCategory(item ? item.category : 'Other');
      setExpiry(item ? item.expiry : todayString());
    }
  }, [visible, item]);

  const submit = () => {
    if (!name.trim()) return Alert.alert('Missing name', 'Please enter the food name.');
    const q = parseInt(quantity, 10);
    if (!q || q < 1) return Alert.alert('Invalid quantity', 'Quantity must be 1 or more.');
    if (!parseDate(expiry)) return Alert.alert('Invalid date', 'Use the format YYYY-MM-DD, e.g. 2026-12-31.');
    onSave({ name: name.trim(), quantity: q, category, expiry });
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <ScrollView contentContainerStyle={s.container}>
        <Text style={s.title}>{item ? 'Edit item' : 'Add food item'}</Text>

        <Text style={s.label}>Name</Text>
        <TextInput style={s.input} value={name} onChangeText={setName} placeholder="e.g. Milk" />

        <Text style={s.label}>Quantity</Text>
        <TextInput style={s.input} value={quantity} onChangeText={setQuantity} keyboardType="number-pad" />

        <Text style={s.label}>Category</Text>
        <View style={s.chips}>
          {CATEGORIES.map((c) => (
            <TouchableOpacity key={c} onPress={() => setCategory(c)}
              style={[s.chip, category === c && s.chipActive]}>
              <Text style={[s.chipText, category === c && s.chipTextActive]}>{c}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={s.label}>Expiry date (YYYY-MM-DD)</Text>
        <TextInput style={s.input} value={expiry} onChangeText={setExpiry}
          placeholder="2026-12-31" autoCapitalize="none" />

        <View style={s.row}>
          <TouchableOpacity style={[s.btn, s.btnGhost]} onPress={onClose}>
            <Text style={s.btnGhostText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.btn} onPress={submit}>
            <Text style={s.btnText}>Save</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </Modal>
  );
}

const s = StyleSheet.create({
  container: { padding: 20, paddingTop: 60 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 16 },
  label: { fontSize: 14, fontWeight: '600', marginTop: 14, marginBottom: 6, color: '#374151' },
  input: { borderWidth: 1, borderColor: '#d1d5db', borderRadius: 10, padding: 12, fontSize: 16, backgroundColor: '#fff' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 20, borderWidth: 1, borderColor: '#d1d5db', backgroundColor: '#fff' },
  chipActive: { backgroundColor: '#16a34a', borderColor: '#16a34a' },
  chipText: { color: '#374151' },
  chipTextActive: { color: '#fff', fontWeight: '600' },
  row: { flexDirection: 'row', gap: 12, marginTop: 28 },
  btn: { flex: 1, backgroundColor: '#16a34a', padding: 14, borderRadius: 10, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  btnGhost: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#d1d5db' },
  btnGhostText: { color: '#374151', fontWeight: '600', fontSize: 16 },
});
