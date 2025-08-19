import React from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

const OrderDetailModal = ({ visible, onClose, order }) => {
  if (!order) {
    return null;
  }

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Detail Pesanan</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Text style={styles.closeButtonText}>✖</Text>
            </TouchableOpacity>
          </View>
          <ScrollView style={styles.modalBody}>
         
            <View style={styles.detailRow}>
              <View style={styles.detailColumn}>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>ID Pesanan</Text>
                  <Text style={styles.detailText}>{order.do_id}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Nama Barang</Text>
                  <Text style={styles.detailText}>{order.goods_name}</Text>
                </View>
              </View>
              <View style={styles.detailColumn}>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Asal</Text>
                  <Text style={styles.detailText}>{order.origin_name}</Text>
                </View>
                <View style={styles.detailItem}>
                  <Text style={styles.detailLabel}>Tujuan</Text>
                  <Text style={styles.detailText}>{order.destination_name}</Text>
                </View>
              </View>
            </View>
            
            
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalView: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    padding: 10,
  },
  closeButtonText: {
    fontSize: 18,
    color: '#888',
  },
  modalBody: {
    
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  detailColumn: {
    flex: 1,
    paddingRight: 10,
  },
  detailItem: {
    marginBottom: 15,
  },
  detailLabel: {
    fontSize: 12,
    color: '#888',
    marginBottom: 4,
  },
  detailText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
});

export default OrderDetailModal;