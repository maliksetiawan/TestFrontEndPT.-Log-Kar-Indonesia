import React, { useState } from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput } from 'react-native';

const STATIC_FILTERS = {
  origin: [
    { name: 'BANDUNG', code: 'BDG' },
    { name: 'JAKARTA', code: 'JKT' },
    { name: 'SURABAYA', code: 'SBY' },
    { name: 'DENPASAR', code: 'DPS' },
    { name: 'MALANG', code: 'MLG' },
  ],
  destination: [
    { name: 'MEDAN', code: 'MDN' },
    { name: 'BANJARMASIN', code: 'BJM' },
    { name: 'PEKANBARU', code: 'PKU' },
    { name: 'PALEMBANG', code: 'PLB' },
    { name: 'BALIKPAPAN', code: 'BPN' },
  ],
};

const FilterPopover = ({ visible, initialFilters, onClose, onApply }) => {
  const [activeTab, setActiveTab] = useState('Origin');
  const [localFilters, setLocalFilters] = useState(initialFilters);
  const [searchKeyword, setSearchKeyword] = useState('');

  const handleCheckboxChange = (tab, code) => {
    setLocalFilters(prev => {
      const currentCodes = prev[tab];
      if (currentCodes.includes(code)) {
        return { ...prev, [tab]: currentCodes.filter(c => c !== code) };
      } else {
        return { ...prev, [tab]: [...currentCodes, code] };
      }
    });
  };

  const handleReset = () => {
    setLocalFilters({ origin_code: [], destination_code: [] });
    setSearchKeyword('');
  };

  const currentOptions = STATIC_FILTERS[activeTab.toLowerCase()];
  const filteredOptions = currentOptions.filter(item =>
    item.name.toLowerCase().includes(searchKeyword.toLowerCase()) ||
    item.code.toLowerCase().includes(searchKeyword.toLowerCase())
  );
  
  const getFilterCount = (tab) => localFilters[tab].length;

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.popover}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Filter</Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={styles.closeButton}>X</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.tabContainer}>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'Origin' && styles.activeTab]}
              onPress={() => setActiveTab('Origin')}
            >
              <Text style={activeTab === 'Origin' ? styles.activeTabText : styles.tabText}>
                Origin ({getFilterCount('origin_code')})
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, activeTab === 'Destination' && styles.activeTab]}
              onPress={() => setActiveTab('Destination')}
            >
              <Text style={activeTab === 'Destination' ? styles.activeTabText : styles.tabText}>
                Destination ({getFilterCount('destination_code')})
              </Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.searchSection}>
            <TextInput
              style={styles.searchFilterInput}
              placeholder="Cari..."
              value={searchKeyword}
              onChangeText={setSearchKeyword}
            />
            {searchKeyword.length > 0 && (
              <TouchableOpacity onPress={() => setSearchKeyword('')} style={styles.clearSearchButton}>
                <Text>X</Text>
              </TouchableOpacity>
            )}
          </View>
          
          <ScrollView style={styles.optionsContainer}>
            {filteredOptions.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.checkboxRow}
                onPress={() => handleCheckboxChange(`${activeTab.toLowerCase()}_code`, item.code)}
              >
                <View style={[styles.checkbox, localFilters[`${activeTab.toLowerCase()}_code`].includes(item.code) && styles.checked]}>
                  {localFilters[`${activeTab.toLowerCase()}_code`].includes(item.code) && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <Text style={styles.checkboxText}>{`${item.name} (${item.code})`}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.footer}>
            <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
              <Text style={styles.footerButtonText}>Reset</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.applyButton} onPress={() => onApply(localFilters)}>
              <Text style={styles.footerButtonText}>Terapkan</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  popover: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 10,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  closeButton: {
    fontSize: 18,
    color: '#888',
  },
  tabContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  tab: {
    flex: 1,
    paddingVertical: 15,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#ff0000ff',
  },
  tabText: {
    color: '#888',
  },
  activeTabText: {
    color: '#ff0000ff',
    fontWeight: 'bold',
  },
  searchSection: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },
  searchFilterInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 40,
  },
  clearSearchButton: {
    marginLeft: 10,
    padding: 5,
  },
  optionsContainer: {
    maxHeight: 200,
    paddingHorizontal: 15,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: '#888',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    borderRadius: 4,
  },
  checked: {
    backgroundColor: '#ff0000ff',
    borderColor: '#ff0000ff',
  },
  checkmark: {
    color: '#fff',
    fontSize: 12,
  },
  checkboxText: {
    fontSize: 16,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  resetButton: {
    padding: 10,
  },
  applyButton: {
    padding: 10,
  },
  footerButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ff0000ff',
  },
});

export default FilterPopover;