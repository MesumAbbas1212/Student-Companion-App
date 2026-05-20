import { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { colors } from '../../theme';
import {
  saveUsername,
  getUsername,
  saveThemePref,
  getThemePref,
  saveFavSubject,
  getFavSubject,
  clearAllPrefs,
} from '../../services/storage';
import CustomButton from '../../components/CustomButton';
import CustomCard from '../../components/CustomCard';

export default function SettingsScreen() {
  const [username, setUsername] = useState('');
  const [theme, setTheme] = useState('');
  const [favSubject, setFavSubject] = useState('');
  const [savedUsername, setSavedUsername] = useState('');
  const [savedTheme, setSavedTheme] = useState('');
  const [savedFavSubject, setSavedFavSubject] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const u = await getUsername();
    const t = await getThemePref();
    const f = await getFavSubject();
    if (u) setSavedUsername(u);
    if (t) setSavedTheme(t);
    if (f) setSavedFavSubject(f);
  };

  const handleSave = async () => {
    setLoading(true);
    if (username.trim()) await saveUsername(username.trim());
    if (theme.trim()) await saveThemePref(theme.trim());
    if (favSubject.trim()) await saveFavSubject(favSubject.trim());
    await loadData();
    setLoading(false);
    Alert.alert('Saved', 'Your preferences have been saved locally!');
  };

  const handleLoad = async () => {
    await loadData();
    Alert.alert('Loaded', 'Saved preferences loaded below.');
  };

  const handleClear = async () => {
    Alert.alert('Confirm', 'Clear all saved preferences?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Clear',
        style: 'destructive',
        onPress: async () => {
          await clearAllPrefs();
          setSavedUsername('');
          setSavedTheme('');
          setSavedFavSubject('');
          Alert.alert('Cleared', 'All preferences have been removed.');
        },
      },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
        <Text style={styles.headerSub}>Manage your preferences</Text>
      </View>

      <CustomCard title="Set Preferences">
        <Text style={styles.label}>Username</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter username"
          placeholderTextColor={colors.placeholder}
          value={username}
          onChangeText={setUsername}
        />

        <Text style={styles.label}>Theme Preference</Text>
        <TextInput
          style={styles.input}
          placeholder="Light / Dark"
          placeholderTextColor={colors.placeholder}
          value={theme}
          onChangeText={setTheme}
        />

        <Text style={styles.label}>Favorite Subject</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., Mathematics"
          placeholderTextColor={colors.placeholder}
          value={favSubject}
          onChangeText={setFavSubject}
        />

        <View style={styles.btnRow}>
          <View style={styles.btnHalf}>
            <CustomButton title="Save" onPress={handleSave} loading={loading} />
          </View>
          <View style={styles.btnHalf}>
            <CustomButton title="Load" onPress={handleLoad} secondary />
          </View>
        </View>
        <View style={{ marginTop: 8 }}>
          <CustomButton title="Clear All Data" onPress={handleClear} danger />
        </View>
      </CustomCard>

      <CustomCard title="Saved Preferences">
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Username</Text>
          <Text style={styles.infoValue}>
            {savedUsername || 'Not set'}
          </Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Theme</Text>
          <Text style={styles.infoValue}>{savedTheme || 'Not set'}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Favorite Subject</Text>
          <Text style={styles.infoValue}>
            {savedFavSubject || 'Not set'}
          </Text>
        </View>
      </CustomCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  header: {
    paddingTop: 16,
    paddingBottom: 8,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.dark,
  },
  headerSub: {
    fontSize: 13,
    color: colors.mutedText,
    marginTop: 2,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.dark,
    marginBottom: 6,
    marginTop: 4,
  },
  input: {
    backgroundColor: colors.background,
    borderWidth: 1.5,
    borderColor: colors.cardBorder,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: colors.dark,
    marginBottom: 12,
  },
  btnRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  btnHalf: {
    flex: 1,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.background,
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
});
