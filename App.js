import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform, StatusBar as RNStatusBar, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import PantryScreen from './src/PantryScreen';
import ShoppingScreen from './src/ShoppingScreen';
import ItemForm from './src/ItemForm';
import { loadData, saveData } from './src/storage';
import { uid } from './src/utils';

export default function App() {
  const [tab, setTab] = useState('pantry');
  const [pantry, setPantry] = useState([]);
  const [shopping, setShopping] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  // Load saved data once on start.
  useEffect(() => {
    loadData().then((d) => {
      setPantry(d.pantry);
      setShopping(d.shopping);
      setLoaded(true);
    });
  }, []);

  // Save whenever data changes (after the first load).
  useEffect(() => {
    if (loaded) saveData({ pantry, shopping });
  }, [pantry, shopping, loaded]);

  const openAdd = () => { setEditing(null); setFormOpen(true); };
  const openEdit = (item) => { setEditing(item); setFormOpen(true); };

  const saveItem = (fields) => {
    if (editing) {
      setPantry((p) => p.map((i) => (i.id === editing.id ? { ...i, ...fields } : i)));
    } else {
      setPantry((p) => [...p, { id: uid(), ...fields }]);
    }
    setFormOpen(false);
  };

  const deleteItem = (id) => setPantry((p) => p.filter((i) => i.id !== id));

  const addShopping = (name) => setShopping((l) => [...l, { id: uid(), name, bought: false }]);
  const toggleShopping = (id) => setShopping((l) => l.map((i) => (i.id === id ? { ...i, bought: !i.bought } : i)));
  const deleteShopping = (id) => setShopping((l) => l.filter((i) => i.id !== id));
  const clearBought = () => setShopping((l) => l.filter((i) => !i.bought));

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar style="dark" />
      <View style={s.header}>
        <Text style={s.title}>FoodKeeper</Text>
        <Text style={s.tagline}>Track food. Waste less.</Text>
      </View>

      <View style={s.body}>
        {tab === 'pantry' ? (
          <PantryScreen items={pantry} onEdit={openEdit} onDelete={deleteItem} />
        ) : (
          <ShoppingScreen list={shopping} onAdd={addShopping} onToggle={toggleShopping}
            onDelete={deleteShopping} onClearBought={clearBought} />
        )}
      </View>

      {tab === 'pantry' && (
        <TouchableOpacity style={s.fab} onPress={openAdd}><Text style={s.fabText}>+</Text></TouchableOpacity>
      )}

      <View style={s.tabs}>
        {[['pantry', 'Pantry'], ['shopping', 'Shopping']].map(([key, label]) => (
          <TouchableOpacity key={key} style={s.tab} onPress={() => setTab(key)}>
            <Text style={[s.tabText, tab === key && s.tabActive]}>{label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ItemForm visible={formOpen} item={editing} onSave={saveItem} onClose={() => setFormOpen(false)} />
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f3f4f6', paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight : 0 },
  header: { paddingHorizontal: 16, paddingTop: 10, paddingBottom: 4 },
  title: { fontSize: 28, fontWeight: '800', color: '#15803d' },
  tagline: { color: '#6b7280' },
  body: { flex: 1 },
  fab: { position: 'absolute', right: 20, bottom: 80, width: 58, height: 58, borderRadius: 29, backgroundColor: '#16a34a', alignItems: 'center', justifyContent: 'center', elevation: 4 },
  fabText: { color: '#fff', fontSize: 32, marginTop: -2 },
  tabs: { flexDirection: 'row', backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#e5e7eb' },
  tab: { flex: 1, alignItems: 'center', padding: 16 },
  tabText: { fontSize: 15, color: '#6b7280', fontWeight: '600' },
  tabActive: { color: '#16a34a' },
});
