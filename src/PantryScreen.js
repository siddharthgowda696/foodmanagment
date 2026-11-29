import React, { useMemo, useState } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { statusOf, sortByExpiry } from './utils';

export default function PantryScreen({ items, onEdit, onDelete }) {
  const [query, setQuery] = useState('');

  const sorted = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? items.filter((i) => i.name.toLowerCase().includes(q) || i.category.toLowerCase().includes(q))
      : items;
    return sortByExpiry(filtered);
  }, [items, query]);

  const counts = useMemo(() => {
    let expired = 0, soon = 0;
    items.forEach((i) => {
      const k = statusOf(i.expiry).key;
      if (k === 'expired') expired++;
      else if (k === 'soon') soon++;
    });
    return { total: items.length, expired, soon };
  }, [items]);

  const confirmDelete = (item) =>
    Alert.alert('Remove item', `Remove "${item.name}" from your pantry?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => onDelete(item.id) },
    ]);

  const renderItem = ({ item }) => {
    const st = statusOf(item.expiry);
    return (
      <TouchableOpacity style={s.card} onPress={() => onEdit(item)} onLongPress={() => confirmDelete(item)}>
        <View style={[s.bar, { backgroundColor: st.color }]} />
        <View style={{ flex: 1 }}>
          <Text style={s.name}>{item.name}</Text>
          <Text style={s.meta}>{item.category} · Qty {item.quantity} · {item.expiry}</Text>
        </View>
        <Text style={[s.badge, { color: st.color }]}>{st.label}</Text>
        <TouchableOpacity onPress={() => confirmDelete(item)} style={s.del}>
          <Text style={s.delText}>✕</Text>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <View style={s.container}>
      <View style={s.summary}>
        <View style={s.box}><Text style={s.num}>{counts.total}</Text><Text style={s.sub}>Items</Text></View>
        <View style={s.box}><Text style={[s.num, { color: '#ea580c' }]}>{counts.soon}</Text><Text style={s.sub}>Expiring soon</Text></View>
        <View style={s.box}><Text style={[s.num, { color: '#dc2626' }]}>{counts.expired}</Text><Text style={s.sub}>Expired</Text></View>
      </View>
      <TextInput style={s.search} placeholder="Search name or category" value={query} onChangeText={setQuery} />
      <FlatList
        data={sorted}
        keyExtractor={(i) => i.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 100 }}
        ListEmptyComponent={<Text style={s.empty}>No items yet. Tap + to add food.</Text>}
      />
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16 },
  summary: { flexDirection: 'row', gap: 10, marginVertical: 12 },
  box: { flex: 1, backgroundColor: '#fff', borderRadius: 12, padding: 12, alignItems: 'center', elevation: 1 },
  num: { fontSize: 24, fontWeight: '700', color: '#16a34a' },
  sub: { fontSize: 12, color: '#6b7280' },
  search: { backgroundColor: '#fff', borderRadius: 10, padding: 10, marginBottom: 10, borderWidth: 1, borderColor: '#e5e7eb' },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 12, padding: 12, marginBottom: 10, elevation: 1 },
  bar: { width: 5, alignSelf: 'stretch', borderRadius: 3, marginRight: 12 },
  name: { fontSize: 16, fontWeight: '600' },
  meta: { fontSize: 12, color: '#6b7280', marginTop: 2 },
  badge: { fontSize: 12, fontWeight: '700', marginHorizontal: 8 },
  del: { padding: 6 },
  delText: { fontSize: 16, color: '#9ca3af' },
  empty: { textAlign: 'center', color: '#6b7280', marginTop: 40 },
});
