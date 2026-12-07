import React from 'react';
import { View, StyleSheet } from 'react-native';
import PlatformCard from './task3-Platform/PlatformCard';

export default function App() {
  return (
    <View style={styles.container}>
      <PlatformCard />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
  },
});