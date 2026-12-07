import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';

import ProfileCard from './components/ProfileCard';
import StatsCard from './components/StatsCard' ;
import ActionButton from './components/ActionButton';

import { theme } from './theme/theme';

export default function App() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Student Dashboard</Text>

      <ProfileCard />

      <StatsCard />

      <View style={styles.actions}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>

        <ActionButton
          title="View My Courses"
          onPress={() => Alert.alert('Courses', 'Opening your courses')}
        />

        <ActionButton
          title="Submit Assignment"
          onPress={() => Alert.alert('Assignments', 'Opening assignments')}
        />

        <ActionButton
          title="View Results"
          onPress={() => Alert.alert('Results', 'Opening your results')}
        />
      </View>

      <Text style={styles.footer}>Student Dashboard © 2026</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.lg,
  },

  heading: {
    fontSize: theme.typography.heading,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginTop: theme.spacing.xl,
    marginBottom: theme.spacing.lg,
  },

  actions: {
    marginTop: theme.spacing.md,
  },

  sectionTitle: {
    fontSize: theme.typography.large,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },

  footer: {
    textAlign: 'center',
    color: theme.colors.muted,
    fontSize: theme.typography.small,
    marginVertical: theme.spacing.xl,
  },
});