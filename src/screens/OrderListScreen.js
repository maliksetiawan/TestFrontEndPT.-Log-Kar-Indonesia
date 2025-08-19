import React, { useState, useEffect } from 'react';
import { View, FlatList, ActivityIndicator, StyleSheet, TextInput, TouchableOpacity, Text, SafeAreaView } from 'react-native';


import Header from '../components/Header';
import CategoryRow from '../components/CategoryRow';
import OrderCard from '../components/OrderCard';
import Pagination from '../components/Pagination';
import FilterPopover from '../components/FilterPopover';
import OrderDetailModal from '../components/OrderDetailModal';

const dummyOrders = [
  { do_id: '123456', goods_name: 'Goods name title 1', origin_name: 'Bandung', destination_name: 'Surabaya', category: 'Barang' },
  { do_id: '123457', goods_name: 'Goods name title 2', origin_name: 'Jakarta', destination_name: 'Malang', category: 'Destination' },
  { do_id: '123458', goods_name: 'Goods name title 3', origin_name: 'Surabaya', destination_name: 'Medan', category: 'Barang' },
  { do_id: '123459', goods_name: 'Goods name title 4', origin_name: 'Denpasar', destination_name: 'Pekanbaru', category: 'Destination' },
  { do_id: '123460', goods_name: 'Goods name title 5', origin_name: 'Malang', destination_name: 'Balikpapan', category: 'Barang' },
  { do_id: '123461', goods_name: 'Goods name title 6', origin_name: 'Bandung', destination_name: 'Banjarmasin', category: 'Destination' },
];

const OrderListScreen = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [isPopoverVisible, setIsPopoverVisible] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [appliedFilters, setAppliedFilters] = useState({
    origin_code: [],
    destination_code: [],
  });

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cardFilter, setCardFilter] = useState({ type: null, value: null });

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const filterOrders = () => {
    let filteredOrders = dummyOrders;

    
    if (selectedCategory !== 'All') {
      filteredOrders = filteredOrders.filter(order => order.category === selectedCategory);
    }

   
    if (searchKeyword) {
      filteredOrders = filteredOrders.filter(order =>
        order.goods_name.toLowerCase().includes(searchKeyword.toLowerCase())
      );
    }

    
    if (cardFilter.type && cardFilter.value) {
      if (cardFilter.type === 'origin') {
        filteredOrders = filteredOrders.filter(order => order.origin_name === cardFilter.value);
      } else if (cardFilter.type === 'destination') {
        filteredOrders = filteredOrders.filter(order => order.destination_name === cardFilter.value);
      }
    }
    
    setOrders(filteredOrders);
  };

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      filterOrders();
      setTotalPages(1); 
      setLoading(false);
    }, 500);
  }, [selectedCategory, searchKeyword, cardFilter]);

  const handleApplyFilters = (newFilters) => {
    setAppliedFilters(newFilters);
    setPage(1);
    setIsPopoverVisible(false);
  };

  const handlePressDetail = (order) => {
    setSelectedOrder(order);
    setIsModalVisible(true);
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
    setSelectedOrder(null);
  };

 
  const handleSelectCategory = (category) => {
    setSelectedCategory(category);
    setCardFilter({ type: null, value: null }); 
  };
  
 
  const handleFilterFromCard = (type, value) => {
    setCardFilter({ type, value });
    setSelectedCategory('All'); 
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header />
      
      <View style={styles.searchAndFilterContainer}>
        <View style={styles.searchInputWrapper}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Cari nama barang..."
            value={searchKeyword}
            onChangeText={text => setSearchKeyword(text)}
          />
        </View>
        <TouchableOpacity style={styles.filterButton} onPress={() => setIsPopoverVisible(true)}>
          <Text style={styles.filterButtonIcon}>☰</Text>
        </TouchableOpacity>
      </View>

      <CategoryRow onSelectCategory={handleSelectCategory} />

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#E53935" />
        </View>
      ) : orders.length > 0 ? (
        <View style={{ flex: 1 }}>
          <FlatList
            data={orders}
            keyExtractor={(item) => item.do_id}
            renderItem={({ item }) => (
              <OrderCard 
                order={item} 
                onDetailPress={handlePressDetail}
                onFilterPress={handleFilterFromCard}
              />
            )}
            numColumns={2}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.listContainer}
          />
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onNext={() => setPage(page + 1)}
            onPrevious={() => setPage(page - 1)}
          />
        </View>
      ) : (
        <View style={styles.noDataContainer}>
          <Text style={styles.noDataText}>Tidak ada data pesanan.</Text>
        </View>
      )}

      <FilterPopover
        visible={isPopoverVisible}
        initialFilters={appliedFilters}
        onClose={() => setIsPopoverVisible(false)}
        onApply={handleApplyFilters}
      />
      
      <OrderDetailModal 
        visible={isModalVisible} 
        onClose={handleCloseModal} 
        order={selectedOrder} 
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F9FC',
  },
  searchAndFilterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#fff',
  },
  searchInputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F2F5',
    borderRadius: 24,
    height: 48,
    paddingHorizontal: 16,
  },
  searchIcon: {
    fontSize: 18,
    color: '#888',
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  filterButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#E53935',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 16,
  },
  filterButtonIcon: {
    color: '#fff',
    fontSize: 24,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContainer: {
    padding: 8,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  noDataContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noDataText: {
    fontSize: 16,
    color: '#888',
  },
});

export default OrderListScreen;