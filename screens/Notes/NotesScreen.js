import { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { colors } from '../../theme';
import { getUser } from '../../services/storage';
import { getNotes, addNote, deleteNote } from '../../services/firebase';
import CustomButton from '../../components/CustomButton';
import NoteItem from '../../components/NoteItem';

export default function NotesScreen() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    init();
  }, []);

  const init = async () => {
    const savedUser = await getUser();
    setUser(savedUser);
    if (savedUser) {
      const fetched = await getNotes(savedUser.id);
      setNotes(fetched);
    }
    setLoading(false);
  };

  const handleAdd = async () => {
    if (!title.trim() || !description.trim()) {
      Alert.alert('Validation', 'Please enter both title and description');
      return;
    }
    if (!user) {
      Alert.alert('Error', 'You must be logged in');
      return;
    }
    setSaving(true);
    const newNote = {
      title: title.trim(),
      description: description.trim(),
      timestamp: new Date().toISOString(),
    };
    const result = await addNote(user.id, newNote);
    setSaving(false);
    if (result.success) {
      setTitle('');
      setDescription('');
      const refreshed = await getNotes(user.id);
      setNotes(refreshed);
    } else {
      Alert.alert('Error', result.error);
    }
  };

  const handleDelete = async (noteId) => {
    if (!user) return;
    await deleteNote(user.id, noteId);
    const refreshed = await getNotes(user.id);
    setNotes(refreshed);
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Notes</Text>
        <Text style={styles.headerSub}>
          {notes.length} note{notes.length !== 1 ? 's' : ''} saved
        </Text>
      </View>

      <View style={styles.inputSection}>
        <TextInput
          style={styles.input}
          placeholder="Note title"
          placeholderTextColor={colors.placeholder}
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={[styles.input, styles.descInput]}
          placeholder="Write your note..."
          placeholderTextColor={colors.placeholder}
          value={description}
          onChangeText={setDescription}
          multiline
        />
        <CustomButton title="Add Note" onPress={handleAdd} loading={saving} />
      </View>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingTop: 12, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <NoteItem note={item} onDelete={handleDelete} />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No notes yet. Add your first note above!</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 20,
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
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
  inputSection: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    gap: 10,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    marginBottom: 8,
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
  },
  descInput: {
    height: 70,
    textAlignVertical: 'top',
  },
  empty: {
    textAlign: 'center',
    color: colors.mutedText,
    marginTop: 40,
    fontSize: 14,
  },
});
