import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const OrderCard = ({ order, onFilterPress, onDetailPress }) => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.orderIdLabel}>ORDER ID</Text>
        <Text style={styles.orderNumber}>{order.do_id}</Text>
      </View>
      <View style={styles.body}>
        <Text style={styles.goodsName}>{order.goods_name}</Text>
        <View style={styles.routeContainer}>
          <TouchableOpacity onPress={() => onFilterPress('origin', order.origin_name)}>
            <Text style={styles.locationText}>{order.origin_name}</Text>
          </TouchableOpacity>
          <Text style={styles.routeArrow}> -> </Text>
          <TouchableOpacity onPress={() => onFilterPress('destination', order.destination_name)}>
            <Text style={styles.locationText}>{order.destination_name}</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.footer}>
        <TouchableOpacity style={styles.detailButton} onPress={() => onDetailPress(order)}>
          <Text style={styles.detailButtonText}>Lihat Detail</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 8,
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    overflow: 'hidden',
  },
  header: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  orderIdLabel: {
    fontSize: 10,
    color: '#888',
  },
  orderNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  body: {
    padding: 12,
  },
  goodsName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#333',
  },
  routeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 14,
    color: '#E53935', 
    fontWeight: 'bold',
  },
  routeArrow: {
    fontSize: 14,
    color: '#666',
  },
  footer: {
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  detailButton: {
    backgroundColor: '#E53935',
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  detailButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default OrderCard;