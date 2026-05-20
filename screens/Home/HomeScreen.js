import { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme';
import { getUser } from '../../services/storage';
import CustomCard from '../../components/CustomCard';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function HomeScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const saved = await getUser();
    setUser(saved);
    setLoading(false);
  };

  if (loading) return <LoadingSpinner />;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Welcome back,</Text>
        <Text style={styles.name}>{user?.name || 'Student'}</Text>
      </View>

      <CustomCard title="Account Info">
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Email</Text>
          <Text style={styles.infoValue}>{user?.email || 'N/A'}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>User ID</Text>
          <Text style={styles.infoValue}>{user?.id || 'N/A'}</Text>
        </View>
      </CustomCard>

      <CustomCard title="Quick Stats">
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>4</Text>
            <Text style={styles.statLabel}>Sections</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>3</Text>
            <Text style={styles.statLabel}>APIs</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>1</Text>
            <Text style={styles.statLabel}>Database</Text>
          </View>
        </View>
      </CustomCard>

      <CustomCard title="How to use">
        <Text style={styles.tipText}>
          📝 <Text style={styles.tipBold}>Notes</Text> — Add and manage your
          notes in Firebase.
        </Text>
        <Text style={styles.tipText}>
          🔍 <Text style={styles.tipBold}>Explore</Text> — Check weather and
          browse products.
        </Text>
        <Text style={styles.tipText}>
          ⚙️ <Text style={styles.tipBold}>Settings</Text> — Save your
          preferences locally.
        </Text>
      </CustomCard>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  header: {
    marginBottom: 20,
  },
  greeting: {
    fontSize: 14,
    color: colors.mutedText,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.dark,
    marginTop: 2,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  infoLabel: {
    fontSize: 13,
    color: colors.bodyText,
  },
  infoValue: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.dark,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 6,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.primary,
  },
  statLabel: {
    fontSize: 12,
    color: colors.mutedText,
    marginTop: 2,
  },
  tipText: {
    fontSize: 13,
    color: colors.bodyText,
    lineHeight: 22,
    marginBottom: 4,
  },
  tipBold: {
    fontWeight: '600',
    color: colors.dark,
  },
});
