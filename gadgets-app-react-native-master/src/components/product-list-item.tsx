import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Link } from 'expo-router';
import { Tables } from '../types/database.types';

export const ProductListItem = ({
  product,
}: {
  product: Tables<'product'>;
}) => {
  return (
    <Link asChild href={`/product/${product.slug}`}>
      <Pressable style={({ pressed }) => [styles.item, pressed && styles.itemPressed]}>
        <View style={styles.itemImageContainer}>
          <Image source={{ uri: product.heroImage }} style={styles.itemImage} />
        </View>
        <View style={styles.itemTextContainer}>
          <Text style={styles.itemTitle} numberOfLines={2}>{product.title}</Text>
          <Text style={styles.itemPrice}>{product.price.toFixed(2)} $</Text>
        </View>
      </Pressable>
    </Link>
  );
};

const styles = StyleSheet.create({
  item: {
    width: '48%',
    backgroundColor: 'white',
    marginVertical: 8,
    borderRadius: 14,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  itemPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  itemImageContainer: {
    borderRadius: 14,
    width: '100%',
    height: 155,
    backgroundColor: '#f5f5f5',
  },
  itemImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  itemTextContainer: {
    padding: 10,
    alignItems: 'flex-end',
    gap: 4,
  },
  itemTitle: {
    fontSize: 14,
    color: '#444',
    textAlign: 'right',
    lineHeight: 20,
  },
  itemPrice: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1BC464',
  },
});
