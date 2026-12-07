import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Platform,
} from 'react-native';

export default function PlatformCard() {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Platform Styling</Text>

      <Text style={styles.description}>
        This card demonstrates platform-specific shadows.
      </Text>

      <Text style={styles.platform}>
        Running on: {Platform.OS}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    margin: 20,

    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
      },

      android: {
        elevation: 6,
      },

      default: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
      },
    }),
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  description: {
    fontSize: 14,
    color: '#555555',
  },

  platform: {
    marginTop: 12,
    color: '#003366',
    fontWeight: 'bold',
  },
});