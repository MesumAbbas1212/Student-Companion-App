import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../theme';

export default function NoteItem({ note, onDelete }) {
  const date = note.timestamp
    ? new Date(note.timestamp).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : '';

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{note.title}</Text>
        <Text style={styles.desc} numberOfLines={2}>
          {note.description}
        </Text>
        <Text style={styles.date}>{date}</Text>
      </View>
      <TouchableOpacity style={styles.deleteBtn} onPress={() => onDelete(note.id)}>
        <Text style={styles.deleteIcon}>✕</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.dark,
    marginBottom: 4,
  },
  desc: {
    fontSize: 13,
    color: colors.bodyText,
    lineHeight: 18,
  },
  date: {
    fontSize: 11,
    color: colors.mutedText,
    marginTop: 6,
  },
  deleteBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.dangerLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  deleteIcon: {
    fontSize: 12,
    color: colors.danger,
    fontWeight: '600',
  },
});
