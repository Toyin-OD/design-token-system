import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  TouchableOpacity,
} from 'react-native';

const DATA = Array.from({ length: 1000 }, (_, index) => ({
  id: index.toString(),
  title: `Student ${index + 1}`,
}));

export default function ListPerformance() {
  const [useFlatList, setUseFlatList] = useState(false);

  const renderItem = ({ item }: { item: (typeof DATA)[0] }) => (
    <View style={styles.item}>
      <Text style={styles.itemText}>{item.title}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>List Performance Test</Text>
      <Text style={styles.subtitle}>Rendering 1,000 student records</Text>

      <View style={styles.buttons}>
        <TouchableOpacity
          style={[styles.button, !useFlatList && styles.activeButton]}
          onPress={() => setUseFlatList(false)}
        >
          <Text style={styles.buttonText}>ScrollView</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, useFlatList && styles.activeButton]}
          onPress={() => setUseFlatList(true)}
        >
          <Text style={styles.buttonText}>FlatList</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.info}>
        Currently using: {useFlatList ? 'FlatList' : 'ScrollView'}
      </Text>

      {useFlatList ? (
        <FlatList
          data={DATA}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          initialNumToRender={10}
          windowSize={5}
        />
      ) : (
        <ScrollView>
          {DATA.map((item) => (
            <View key={item.id} style={styles.item}>
              <Text style={styles.itemText}>{item.title}</Text>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#003366',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
    marginBottom: 20,
  },
  buttons: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  button: {
    flex: 1,
    padding: 12,
    backgroundColor: '#777',
    marginRight: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  activeButton: {
    backgroundColor: '#003366',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  info: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  item: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginBottom: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DDD',
  },
  itemText: {
    fontSize: 16,
  },
});