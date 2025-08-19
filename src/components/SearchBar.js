import React from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';

const SearchBar = ({ searchKeyword, setSearchKeyword, onFilterPress }) => {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Cari nama barang..."
        value={searchKeyword}
        onChangeText={setSearchKeyword}
      />
      {searchKeyword.length > 0 && (
        <TouchableOpacity onPress={() => setSearchKeyword('')} style={styles.clearButton}>
          <Text style={styles.clearText}>X</Text>
        </TouchableOpacity>
      )}
      <TouchableOpacity style={styles.filterButton} onPress={onFilterPress}>
        <Text style={styles.filterText}>Filter</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  input: {
    flex: 1,
    height: 40,
    backgroundColor: '#f5f5f5',
    borderRadius: 20,
    paddingHorizontal: 15,
  },
  clearButton: {
    position: 'absolute',
    right: 70,
    padding: 10,
  },
  clearText: {
    color: '#888',
    fontWeight: 'bold',
  },
  filterButton: {
    marginLeft: 10,
  },
  filterText: {
    color: '#007AFF',
    fontWeight: 'bold',
  },
});

export default SearchBar;