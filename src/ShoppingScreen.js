import React, { useState } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

export default function ShoppingScreen({ list, onAdd, onToggle, onDelete, onClearBought }) {
  const [text, setText] = useState('');

  const add = () => {
    if (!text.trim()) return;
    onAdd(text.trim());
    setText('');
  };

  const boughtCount = list.filter((i) => i.bought).length;

  return (
    <View style={s.container}>
      <View style={s.addRow}>
        <TextInput style={s.input} value={text} onChangeText={setText}
          placeholder="Add shopping item" onSubmitEditing={add} returnKeyType="done" />
        <TouchableOpacity style={s.addBtn} onPress={add}><Text style={s.addText}>Add</Text></TouchableOpacity>
      </View>
      <FlatList
        data={list}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={s.row}>
            <TouchableOpacity style={s.left} onPress={() => onToggle(item.id)}>
              <Text style={s.check}>{item.bought ? '☑' : '☐'}</Text>
              <Text style={[s.name, item.bought && s.done]}>{item.name}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => onDelete(item.id)}><Text style={s.del}>✕</Text></TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={<Text style={s.empty}>Your shopping list is empty.</Text>}
      />
      {boughtCount > 0 && (
        <TouchableOpacity style={s.clear} onPress={onClearBought}>
          <Text style={s.clearText}>Clear {boughtCount} bought item{boughtCount > 1 ? 's' : ''}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  addRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  input: { flex: 1, backgroundColor: '#fff', borderRadius: 10, padding: 12, borderWidth: 1, borderColor: '#e5e7eb' },
  addBtn: { backgroundColor: '#16a34a', borderRadius: 10, paddingHorizontal: 18, justifyContent: 'center' },
  addText: { color: '#fff', fontWeight: '700' },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 8 },
  left: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  check: { fontSize: 22, marginRight: 10 },
  name: { fontSize: 16 },
  done: { textDecorationLine: 'line-through', color: '#9ca3af' },
  del: { fontSize: 16, color: '#9ca3af', padding: 4 },
  empty: { textAlign: 'center', color: '#6b7280', marginTop: 40 },
  clear: { padding: 14, alignItems: 'center' },
  clearText: { color: '#dc2626', fontWeight: '600' },
});
