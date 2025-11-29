import React, { useState } from 'react';
import { View, Text, Button, Image, StyleSheet } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useApp } from '../../src/context/AppContext';

export default function DocsScreen() {
  const { addDoc } = useApp();
  const [preview, setPreview] = useState<string | null>(null);

  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      alert("Camera permission needed");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      quality: 0.8,
      base64: false
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;

      const newDoc = {
        id: Date.now().toString(),
        label: "New Document",
        uri
      };

      addDoc(newDoc);
      setPreview(uri);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Documents</Text>

      <Button title="Take Photo" onPress={takePhoto} />

      {preview && (
        <Image source={{ uri: preview }} style={styles.preview} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#0f172a" },
  header: { color: "white", fontSize: 22, marginBottom: 20 },
  preview: {
    width: "100%",
    height: 300,
    marginTop: 20,
    borderRadius: 8
  }
});
