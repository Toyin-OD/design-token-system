import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../theme/theme';

export default function StatsCard() {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>My Learning Progress</Text>

      <View style={styles.statsContainer}>
        <View style={styles.stat}>
          <Text style={styles.number}>6</Text>
          <Text style={styles.label}>Courses</Text>
        </View>

        <View style={styles.stat}>
          <Text style={styles.number}>12</Text>
          <Text style={styles.label}>Assignments</Text>
        </View>

        <View style={styles.stat}>
          <Text style={styles.number}>85%</Text>
          <Text style={styles.label}>Progress</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.medium,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },

  title: {
    fontSize: theme.typography.large,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },

  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  stat: {
    alignItems: 'center',
  },

  number: {
    fontSize: theme.typography.heading,
    fontWeight: 'bold',
    color: theme.colors.primary,
  },

  label: {
    fontSize: theme.typography.small,
    color: theme.colors.muted,
    marginTop: theme.spacing.xs,
  },
});