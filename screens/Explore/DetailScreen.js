import { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { colors } from '../../theme';
import { fetchProductDetail } from '../../services/api';
import CustomCard from '../../components/CustomCard';

export default function DetailScreen({ route, navigation }) {
  const { productId } = route.params;
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDetail();
  }, []);

  const loadDetail = async () => {
    try {
      const data = await fetchProductDetail(productId);
      setProduct(data);
    } catch (err) {
      setProduct(null);
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (!product) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={{ color: colors.mutedText }}>Product not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <Image source={{ uri: product.image }} style={styles.image} />

      <CustomCard>
        <Text style={styles.title}>{product.title}</Text>
        <Text style={styles.brand}>{product.brand}</Text>
        <Text style={styles.category}>{product.category}</Text>

        <View style={styles.priceRow}>
          <Text style={styles.price}>${product.price}</Text>
          <View style={styles.ratingBadge}>
            <Text style={styles.star}>★</Text>
            <Text style={styles.ratingText}>{product.rating}</Text>
          </View>
        </View>

        <Text style={styles.descTitle}>Description</Text>
        <Text style={styles.desc}>{product.description}</Text>

        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>Stock</Text>
          <Text style={styles.metaValue}>{product.stock} units</Text>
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
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    paddingBottom: 40,
  },
  backBtn: {
    padding: 16,
  },
  backText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.primary,
  },
  image: {
    width: '100%',
    height: 250,
    resizeMode: 'cover',
    marginBottom: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.dark,
  },
  brand: {
    fontSize: 13,
    color: colors.mutedText,
    marginTop: 2,
  },
  category: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '600',
    marginTop: 4,
    textTransform: 'capitalize',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: colors.background,
  },
  price: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.primary,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.warningLight,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  star: {
    fontSize: 14,
    color: colors.starColor,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.warning,
  },
  descTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.dark,
    marginTop: 14,
    marginBottom: 6,
  },
  desc: {
    fontSize: 13,
    color: colors.bodyText,
    lineHeight: 22,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 14,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: colors.background,
  },
  metaLabel: {
    fontSize: 13,
    color: colors.bodyText,
  },
  metaValue: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.dark,
  },
});
