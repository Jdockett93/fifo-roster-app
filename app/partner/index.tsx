import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useApp } from '../../src/context/AppContext';
import { encodeShareCode, decodeShareCode } from '../../src/logic/partnerSync';

export default function PartnerScreen() {
  const { rosterConfig, earningsConfig, setRosterConfig, setEarningsConfig } = useApp();
  const [generatedCode, setGeneratedCode] = useState('');
  const [inputCode, setInputCode] = useState('');

  const handleGenerate = () => {
    if (!rosterConfig) {
      Alert.alert('No roster setup', 'Set up your roster first.');
      return;
    }
    const code = encodeShareCode(rosterConfig, earningsConfig ?? undefined);
    setGeneratedCode(code);
  };

  const handleImport = () => {
    if (!inputCode.trim()) return;

    const payload = decodeShareCode(inputCode);
    if (!payload) {
      Alert.alert('Invalid code', 'That code could not be read. Check it and try again.');
      return;
    }

    setRosterConfig(payload.rosterConfig);
    if (payload.earningsConfig) {
      setEarningsConfig(payload.earningsConfig);
    }

    Alert.alert('Imported', 'Roster has been set from partner code.');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Partner Sync</Text>
      <Text style={styles.subTitle}>
        Share your roster with your partner using a simple code. No accounts, no cloud.
      </Text>

      {/* Generate code */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>1. Generate code</Text>
        <TouchableOpacity style={styles.button} onPress={handleGenerate}>
          <Text style={styles.buttonText}>Generate from my roster</Text>
        </TouchableOpacity>

        {generatedCode ? (
          <>
            <Text style={styles.label}>Share this code:</Text>
            <Text selectable style={styles.codeBox}>
              {generatedCode}
            </Text>
          </>
        ) : null}
      </View>

      {/* Import code */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>2. Import code</Text>
        <Text style={styles.label}>Paste partner’s code here:</Text>
        <TextInput
          style={styles.input}
          value={inputCode}
          onChangeText={setInputCode}
          placeholder="FIFO1-..."
          placeholderTextColor="#6b7280"
          multiline
        />
        <TouchableOpacity style={styles.buttonSecondary} onPress={handleImport}>
          <Text style={styles.buttonSecondaryText}>Import roster from code</Text>
        </TouchableOpacity>
      </View>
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
  card: {
    backgroundColor: '#020617',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#1f2937',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#e5e7eb',
    marginBottom: 8,
  },
  label: {
    color: '#9ca3af',
    fontSize: 13,
    marginTop: 8,
    marginBottom: 4,
  },
  button: {
    backgroundColor: '#22c55e',
    paddingVertical: 10,
    borderRadius: 999,
    alignItems: 'center',
  },
  buttonText: {
    color: '#022c22',
    fontWeight: '600',
  },
  buttonSecondary: {
    marginTop: 8,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#22c55e',
    alignItems: 'center',
  },
  buttonSecondaryText: {
    color: '#bbf7d0',
    fontWeight: '600',
  },
  codeBox: {
    backgroundColor: '#020617',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#374151',
    padding: 8,
    color: '#f9fafb',
    fontSize: 12,
    marginTop: 4,
  },
  input: {
    backgroundColor: '#020617',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#374151',
    padding: 8,
    color: '#f9fafb',
    fontSize: 13,
    minHeight: 60,
  },
});
