import { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { colors } from '../../theme';
import { fetchWeather, fetchMovies } from '../../services/api';
import WeatherCard from '../../components/WeatherCard';
import CustomCard from '../../components/CustomCard';

export default function ExploreScreen({ navigation }) {
  const [weather, setWeather] = useState(null);
  const [products, setProducts] = useState([]);
  const [city, setCity] = useState('Islamabad');
  const [loadingWeather, setLoadingWeather] = useState(true);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [weatherError, setWeatherError] = useState('');

  useEffect(() => {
    loadWeather();
    loadProducts();
  }, []);

  const loadWeather = async (searchCity) => {
    setLoadingWeather(true);
    setWeatherError('');
    try {
      const data = await fetchWeather(searchCity || city);
      setWeather(data);
    } catch (err) {
      setWeatherError(err.message);
      setWeather(null);
    }
    setLoadingWeather(false);
  };

  const loadProducts = async () => {
    setLoadingProducts(true);
    try {
      const data = await fetchMovies();
      setProducts(data);
    } catch (err) {
      setProducts([]);
    }
    setLoadingProducts(false);
  };

  const handleSearch = () => {
    if (city.trim()) loadWeather(city.trim());
  };

  const renderProduct = ({ item }) => (
    <TouchableOpacity
      style={styles.productCard}
      onPress={() => navigation.navigate('Detail', { productId: item.id })}
      activeOpacity={0.7}
    >
      <Image source={{ uri: item.image }} style={styles.productImage} />
      <View style={styles.productInfo}>
        <Text style={styles.productTitle} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.productBrand}>{item.brand}</Text>
        <Text style={styles.productPrice}>${item.price}</Text>
        <View style={styles.ratingRow}>
          <Text style={styles.star}>★</Text>
          <Text style={styles.ratingText}>{item.rating}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Explore</Text>
        <Text style={styles.headerSub}>Weather & Trending Products</Text>
      </View>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        contentContainerStyle={{ paddingBottom: 100 }}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            <Text style={styles.sectionTitle}>🌤 Weather</Text>
            {loadingWeather ? (
              <ActivityIndicator
                size="small"
                color={colors.primary}
                style={{ marginBottom: 16 }}
              />
            ) : weatherError ? (
              <CustomCard title="Weather">
                <Text style={styles.errorText}>
                  {weatherError}. Use OpenWeather API key.
                </Text>
              </CustomCard>
            ) : weather ? (
              <WeatherCard weather={weather} />
            ) : null}

            <View style={styles.searchRow}>
              <TextInput
                style={styles.searchInput}
                placeholder="Search city..."
                placeholderTextColor={colors.placeholder}
                value={city}
                onChangeText={setCity}
                onSubmitEditing={handleSearch}
              />
              <TouchableOpacity style={styles.searchBtn} onPress={handleSearch}>
                <Text style={styles.searchBtnText}>Search</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.sectionTitle}>🔥 Trending Products</Text>
            {loadingProducts && (
              <ActivityIndicator
                size="small"
                color={colors.primary}
                style={{ marginBottom: 16 }}
              />
            )}
          </>
        }
        renderItem={renderProduct}
        ListEmptyComponent={
          !loadingProducts ? (
            <Text style={styles.empty}>No products found</Text>
          ) : null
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
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.dark,
    marginBottom: 10,
    marginTop: 4,
  },
  searchRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  searchInput: {
    flex: 1,
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.cardBorder,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: colors.dark,
  },
  searchBtn: {
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBtnText: {
    color: colors.white,
    fontWeight: '600',
    fontSize: 14,
  },
  columnWrapper: {
    gap: 12,
    marginBottom: 12,
  },
  productCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  productImage: {
    width: '100%',
    height: 120,
    resizeMode: 'cover',
  },
  productInfo: {
    padding: 10,
  },
  productTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.dark,
  },
  productBrand: {
    fontSize: 11,
    color: colors.mutedText,
    marginTop: 2,
  },
  productPrice: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.primary,
    marginTop: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  star: {
    fontSize: 14,
    color: colors.starColor,
  },
  ratingText: {
    fontSize: 12,
    color: colors.bodyText,
    fontWeight: '600',
  },
  errorText: {
    color: colors.danger,
    fontSize: 13,
    textAlign: 'center',
  },
  empty: {
    textAlign: 'center',
    color: colors.mutedText,
    marginTop: 40,
    fontSize: 14,
  },
});
