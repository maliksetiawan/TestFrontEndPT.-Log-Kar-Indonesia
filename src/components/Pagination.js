import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const Pagination = ({ currentPage, totalPages, onNext, onPrevious }) => {
  return (
    <View style={styles.paginationContainer}>
      <TouchableOpacity
        style={[styles.button, currentPage === 1 && styles.disabledButton]}
        onPress={onPrevious}
        disabled={currentPage === 1}
      >
        <Text style={styles.buttonText}>Sebelumnya</Text>
      </TouchableOpacity>
      <Text style={styles.pageText}>{`Halaman ${currentPage} dari ${totalPages}`}</Text>
      <TouchableOpacity
        style={[styles.button, currentPage === totalPages && styles.disabledButton]}
        onPress={onNext}
        disabled={currentPage === totalPages}
      >
        <Text style={styles.buttonText}>Selanjutnya</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
    backgroundColor: '#E5E5E5',
  },
  disabledButton: {
    backgroundColor: '#F0F0F0',
  },
  buttonText: {
    color: '#333',
    fontWeight: '600',
  },
  pageText: {
    fontSize: 14,
    color: '#555',
  },
});

export default Pagination;