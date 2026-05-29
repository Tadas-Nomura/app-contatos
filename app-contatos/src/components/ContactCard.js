// components/ContactCard.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ContactCard({ contact }) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{contact.name}</Text>
      <Text style={styles.info}>📧 {contact.email}</Text>
      <Text style={styles.info}>📞 {contact.phone}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  name: { fontSize: 17, fontWeight: 'bold', color: '#1e1e2e', marginBottom: 4 },
  info: { fontSize: 14, color: '#555', marginTop: 2 },
});