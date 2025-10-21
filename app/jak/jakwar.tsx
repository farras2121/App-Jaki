import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const jakwar = () => {
  const newsData = [
    {
      id: '1',
      title: 'Pemprov DKI Luncurkan Program Kebersihan Kota',
      summary: 'Program baru untuk meningkatkan kesadaran masyarakat terhadap kebersihan lingkungan.',
      date: '21 Oktober 2025',
      image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800',
    },
    {
      id: '2',
      title: 'TransJakarta Tambah 50 Armada Listrik Baru',
      summary: 'Penambahan armada bus listrik dilakukan untuk mengurangi emisi di Jakarta.',
      date: '20 Oktober 2025',
      image: 'https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?w=800',
    },
    {
      id: '3',
      title: 'Festival Kuliner Jakarta Kembali Hadir!',
      summary: 'Nikmati berbagai kuliner khas Betawi dan modern di Lapangan Banteng.',
      date: '18 Oktober 2025',
      image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800',
    },
  ];

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.summary}>{item.summary}</Text>
        <Text style={styles.date}>{item.date}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>JakWarta</Text>
      <FlatList
        data={newsData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
      />
    </ScrollView>
  );
};

export default jakwar;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 180,
  },
  textContainer: {
    padding: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 6,
  },
  summary: {
    fontSize: 14,
    color: '#555',
    marginBottom: 8,
  },
  date: {
    fontSize: 12,
    color: '#888',
    textAlign: 'right',
  },
});
