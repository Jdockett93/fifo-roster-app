import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, TouchableOpacity } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useRouter } from 'expo-router';
import { useApp } from '../../src/context/AppContext';


export default function RosterSetupScreen() {
  const router = useRouter();
  const { setRosterConfig } = useApp();

  const [startDate, setStartDate] = useState<Date>(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [daysOn, setDaysOn] = useState('7');
  const [daysOff, setDaysOff] = useState('7');
  const [swingName, setSwingName] = useState('7/7');

  // Travel settings
  const [flyIn, setFlyIn] = useState<'before' | 'morning'>('morning');
  const [flyOut, setFlyOut] = useState<'same-day' | 'after'>('same-day');


  const handleSave = () => {
    if (!daysOn || !daysOff) return;

    const config = {
      startDate: startDate.toISOString().split('T')[0],
      daysOn: parseInt(daysOn),
      daysOff: parseInt(daysOff),
      swingName,
      flyIn,
      flyOut,
    };

    setRosterConfig(config);

    router.replace('/calendar');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Setup Your FIFO Roster</Text>

      {/* Start Date Picker */}
      <Text style={styles.label}>Start Date</Text>
      <TouchableOpacity onPress={() => setShowPicker(true)} style={styles.dateButton}>
        <Text style={styles.dateText}>
          {startDate.toISOString().split('T')[0]}
        </Text>
      </TouchableOpacity>

      {showPicker && (
        <DateTimePicker
          value={startDate}
          mode="date"
          display="default"
          onChange={(event, selected) => {
            setShowPicker(false);
            if (selected) setStartDate(selected);
          }}
        />
      )}

      {/* Swing Name */}
      <Text style={styles.label}>Swing Name</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. 8/6"
        value={swingName}
        onChangeText={setSwingName}
      />

      {/* Days ON */}
      <Text style={styles.label}>Days ON</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={daysOn}
        onChangeText={setDaysOn}
      />

      {/* Days OFF */}
      <Text style={styles.label}>Days OFF</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={daysOff}
        onChangeText={setDaysOff}
      />

            {/* Fly-In Options */}
      <Text style={styles.label}>Fly-In</Text>
      <View style={styles.optionRow}>

        <TouchableOpacity
          style={flyIn === 'before' ? styles.optionActive : styles.option}
          onPress={() => setFlyIn('before')}
        >
          <Text style={styles.optionText}>Day Before</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={flyIn === 'morning' ? styles.optionActive : styles.option}
          onPress={() => setFlyIn('morning')}
        >
          <Text style={styles.optionText}>Morning Of</Text>
        </TouchableOpacity>
      </View>

      {/* Fly-Out Options */}
      <Text style={styles.label}>Fly-Out</Text>
      <View style={styles.optionRow}>
        <TouchableOpacity
          style={flyOut === 'same-day' ? styles.optionActive : styles.option}
          onPress={() => setFlyOut('same-day')}
        >
          <Text style={styles.optionText}>Same Day</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={flyOut === 'after' ? styles.optionActive : styles.option}
          onPress={() => setFlyOut('after')}
        >
          <Text style={styles.optionText}>Next Day</Text>
        </TouchableOpacity>
      </View>


      {/* Save */}
      <View style={{ marginTop: 20 }}>
        <Button title="Save Roster" onPress={handleSave} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#0f172a',
  },
  header: {
    color: 'white',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  label: {
    color: '#e5e7eb',
    marginTop: 12,
    marginBottom: 4,
  },
  input: {
    padding: 12,
    backgroundColor: '#1e293b',
    color: 'white',
    borderRadius: 8,
  },
  dateButton: {
    padding: 12,
    backgroundColor: '#1e293b',
    borderRadius: 8,
  },
  dateText: {
    color: 'white',
  },

  optionRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  marginTop: 8,
  marginBottom: 16,
},

option: {
  padding: 10,
  backgroundColor: '#1e293b',
  borderRadius: 8,
  flex: 1,
  marginRight: 8,
},

optionActive: {
  padding: 10,
  backgroundColor: '#4ade80', // green highlight
  borderRadius: 8,
  flex: 1,
  marginRight: 8,
},

optionText: {
  textAlign: 'center',
  color: 'white',
},

});
