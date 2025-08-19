import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

const Header = () => {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.headerTitle}>Pesan Barang Barang</Text>
        <Text style={styles.headerSubtitle}>Order Pengiriman Barang!</Text>
      </View>
      <Image
        source={{ uri: 'https://cdn.pixabay.com/photo/2020/05/26/19/21/woman-5224326_960_720.png' }}
        style={styles.profileImage}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#E53935',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#888',
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
});

export default Header;