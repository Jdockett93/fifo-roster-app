import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { useApp } from '../../src/context/AppContext';
import { DocItem } from '../../src/models/roster';

export default function DocsScreen() {
  const { docs, addDoc, removeDoc } = useApp();

  const handleAddDoc = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      copyToCacheDirectory: true,
    });

    if (result.canceled) return;

    const file = result.assets[0];

    const newDoc: DocItem = {
      id: `${Date.now()}`,
      label: file.name,
      uri: file.uri,
      mimeType: file.mimeType,
    };

    addDoc(newDoc);
  };

  const confirmDelete = (id: string, label: string) => {
    Alert.alert(
      'Remove document',
      `Remove "${label}" from your wallet?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Remove', style: 'destructive', onPress: () => removeDoc(id) },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Document Wallet</Text>
      <Text style={styles.subTitle}>
        Store your tickets, medicals, inductions and site passes here.
      </Text>

      <TouchableOpacity style={styles.addButton} onPress={handleAddDoc}>
        <Text style={styles.addButtonText}>+ Add document</Text>
      </TouchableOpacity>

      <FlatList
        data={docs}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingVertical: 8 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.docCard}
            onLongPress={() => confirmDelete(item.id, item.label)}
          >
            <Text style={styles.docLabel}>{item.label}</Text>
            <Text style={styles.docMeta}>
              {item.mimeType ?? 'File'}
            </Text>
            <Text style={styles.docHint}>Long press to remove</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No docs yet. Tap "Add document" to start.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#020617',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#f9fafb',
    marginBottom: 4,
  },
  subTitle: {
    color: '#9ca3af',
    fontSize: 13,
    marginBottom: 12,
  },
  addButton: {
    backgroundColor: '#22c55e',
    paddingVertical: 10,
    borderRadius: 999,
    alignItems: 'center',
    marginBottom: 12,
  },
  addButtonText: {
    color: '#022c22',
    fontWeight: '600',
  },
  docCard: {
    backgroundColor: '#020617',
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: '#1f2937',
    marginBottom: 8,
  },
  docLabel: {
    color: '#f9fafb',
    fontSize: 15,
    fontWeight: '600',
  },
  docMeta: {
    color: '#9ca3af',
    fontSize: 12,
    marginTop: 2,
  },
  docHint: {
    color: '#64748b',
    fontSize: 11,
    marginTop: 6,
  },
  emptyText: {
    color: '#64748b',
    fontSize: 13,
    marginTop: 16,
  },
});
