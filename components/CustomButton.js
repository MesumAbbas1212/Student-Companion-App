import { TouchableOpacity, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { colors } from '../theme';

export default function CustomButton({ title, onPress, loading, secondary, danger, small }) {
  const bg = danger ? colors.danger : secondary ? colors.white : colors.primary;
  const txt = danger ? colors.white : secondary ? colors.primary : colors.white;
  const border = secondary ? colors.primary : 'transparent';

  return (
    <TouchableOpacity
      style={[
        styles.btn,
        { backgroundColor: bg, borderColor: border, borderWidth: secondary ? 1.5 : 0 },
        small && styles.small,
      ]}
      onPress={onPress}
      disabled={loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={txt} />
      ) : (
        <Text style={[styles.text, { color: txt }, small && styles.smallText]}>
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  small: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  text: {
    fontSize: 15,
    fontWeight: '600',
  },
  smallText: {
    fontSize: 13,
  },
});
