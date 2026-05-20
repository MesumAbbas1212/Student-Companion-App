import { View, Text, Image, StyleSheet } from 'react-native';
import { colors } from '../theme';

export default function WeatherCard({ weather }) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Image source={{ uri: weather.icon }} style={styles.icon} />
        <View>
          <Text style={styles.temp}>{weather.temp}°C</Text>
          <Text style={styles.city}>{weather.city}</Text>
          <Text style={styles.desc}>{weather.description}</Text>
        </View>
      </View>
      <View style={styles.details}>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Humidity</Text>
          <Text style={styles.detailValue}>{weather.humidity}%</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Wind</Text>
          <Text style={styles.detailValue}>{weather.windSpeed} m/s</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Condition</Text>
          <Text style={styles.detailValue}>{weather.condition}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.primaryLight,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  icon: {
    width: 60,
    height: 60,
  },
  temp: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.primary,
  },
  city: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.dark,
  },
  desc: {
    fontSize: 12,
    color: colors.bodyText,
    textTransform: 'capitalize',
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(74,108,247,0.15)',
  },
  detailItem: {
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 11,
    color: colors.mutedText,
  },
  detailValue: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.dark,
    marginTop: 2,
  },
});
