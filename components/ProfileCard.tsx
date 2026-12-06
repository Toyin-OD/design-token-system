import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../theme/theme';

export default function ProfileCard() {
  return (
    <View style={styles.card}>
      <Text style={styles.greeting}>Welcome back!</Text>
      <Text style={styles.name}>Toyin</Text>
      <Text style={styles.department}>Software Engineering Student</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.lg,
    borderRadius: theme.borderRadius.large,
    marginBottom: theme.spacing.md,
  },

  greeting: {
    color: theme.colors.surface,
    fontSize: theme.typography.medium,
  },

  name: {
    color: theme.colors.surface,
    fontSize: theme.typography.heading,
    fontWeight: 'bold',
    marginVertical: theme.spacing.xs,
  },

  department: {
    color: theme.colors.surface,
    fontSize: theme.typography.small,
  },
});