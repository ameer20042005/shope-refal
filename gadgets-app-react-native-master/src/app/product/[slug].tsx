import { Redirect, Stack, useLocalSearchParams } from 'expo-router';
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
} from 'react-native';
import { useToast } from 'react-native-toast-notifications';
import { useState } from 'react';

import { useCartStore } from '../../store/cart-store';
import { getProduct } from '../../api/api';
import { ActivityIndicator } from 'react-native';

const ProductDetails = () => {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const toast = useToast();

  const { data: product, error, isLoading } = getProduct(slug);

  const { items, addItem, incrementItem, decrementItem } = useCartStore();

  const cartItem = items.find(item => item.id === product?.id);

  const initialQuantity = cartItem ? cartItem.quantity : 0;

  const [quantity, setQuantity] = useState(initialQuantity);

  if (isLoading) return <ActivityIndicator size='large' color='#1BC464' style={{ flex: 1, justifyContent: 'center' }} />;
  if (error) return <Text style={styles.errorMessage}>خطأ: {error.message}</Text>;
  if (!product) return <Redirect href='/404' />;

  const increaseQuantity = () => {
    if (quantity < product.maxQuantity) {
      setQuantity(prev => prev + 1);
      incrementItem(product.id);
    } else {
      toast.show('لا يمكن إضافة أكثر من الحد الأقصى', {
        type: 'warning',
        placement: 'top',
        duration: 1500,
      });
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
      decrementItem(product.id);
    }
  };

  const addToCart = () => {
    addItem({
      id: product.id,
      title: product.title,
      heroImage: product.heroImage,
      price: product.price,
      quantity,
      maxQuantity: product.maxQuantity,
    });
    toast.show('تمت الإضافة إلى السلة', {
      type: 'success',
      placement: 'top',
      duration: 1500,
    });
  };

  const totalPrice = (product.price * quantity).toFixed(2);

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: product.title }} />

      <ScrollView showsVerticalScrollIndicator={false}>
        <Image source={{ uri: product.heroImage }} style={styles.heroImage} />

        <View style={styles.contentContainer}>
          <Text style={styles.title}>{product.title}</Text>

          <View style={styles.priceContainer}>
            <View style={styles.priceBox}>
              <Text style={styles.priceLabel}>سعر الوحدة</Text>
              <Text style={styles.priceValue}>{product.price.toFixed(2)} $</Text>
            </View>
            <View style={[styles.priceBox, styles.totalBox]}>
              <Text style={styles.priceLabel}>الإجمالي</Text>
              <Text style={[styles.priceValue, styles.totalValue]}>{totalPrice} $</Text>
            </View>
          </View>

          <View style={styles.stockInfo}>
            <Text style={styles.stockText}>المتوفر في المخزن: {product.maxQuantity} قطعة</Text>
          </View>

          {product.imagesUrl && product.imagesUrl.length > 0 && (
            <View style={styles.imagesSection}>
              <Text style={styles.sectionTitle}>صور المنتج</Text>
              <FlatList
                data={product.imagesUrl}
                keyExtractor={(item, index) => index.toString()}
                renderItem={({ item }) => (
                  <Image source={{ uri: item }} style={styles.image} />
                )}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.imagesContainer}
              />
            </View>
          )}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.quantityRow}>
          <TouchableOpacity
            style={[styles.quantityButton, quantity <= 1 && styles.quantityButtonDisabled]}
            onPress={decreaseQuantity}
            disabled={quantity <= 1}
          >
            <Text style={styles.quantityButtonText}>−</Text>
          </TouchableOpacity>

          <Text style={styles.quantity}>{quantity}</Text>

          <TouchableOpacity
            style={[styles.quantityButton, quantity >= product.maxQuantity && styles.quantityButtonDisabled]}
            onPress={increaseQuantity}
            disabled={quantity >= product.maxQuantity}
          >
            <Text style={styles.quantityButtonText}>+</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.addToCartButton, quantity === 0 && styles.addToCartButtonDisabled]}
          onPress={addToCart}
          disabled={quantity === 0}
        >
          <Text style={styles.addToCartText}>
            {quantity === 0 ? 'اختر الكمية' : 'أضف إلى السلة'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ProductDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  heroImage: {
    width: '100%',
    height: 280,
    resizeMode: 'cover',
  },
  contentContainer: {
    padding: 16,
    gap: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111',
    textAlign: 'right',
    lineHeight: 32,
  },
  priceContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  priceBox: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  totalBox: {
    borderWidth: 1.5,
    borderColor: '#1BC464',
  },
  priceLabel: {
    fontSize: 12,
    color: '#888',
    marginBottom: 4,
  },
  priceValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
  },
  totalValue: {
    color: '#1BC464',
  },
  stockInfo: {
    backgroundColor: '#fff8e1',
    borderRadius: 10,
    padding: 10,
    alignItems: 'flex-end',
  },
  stockText: {
    fontSize: 13,
    color: '#f57c00',
    fontWeight: '500',
  },
  imagesSection: {
    gap: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'right',
  },
  imagesContainer: {
    paddingBottom: 8,
    gap: 8,
  },
  image: {
    width: 100,
    height: 100,
    marginRight: 8,
    borderRadius: 10,
    backgroundColor: '#f0f0f0',
  },
  footer: {
    backgroundColor: '#fff',
    padding: 16,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderColor: '#eee',
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 5,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },
  quantityButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#1BC464',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#1BC464',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  quantityButtonDisabled: {
    backgroundColor: '#ccc',
    shadowOpacity: 0,
    elevation: 0,
  },
  quantityButtonText: {
    fontSize: 22,
    color: '#fff',
    fontWeight: 'bold',
    lineHeight: 26,
  },
  quantity: {
    fontSize: 22,
    fontWeight: 'bold',
    minWidth: 40,
    textAlign: 'center',
    color: '#111',
  },
  addToCartButton: {
    backgroundColor: '#1BC464',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#1BC464',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  addToCartButtonDisabled: {
    backgroundColor: '#ccc',
    shadowOpacity: 0,
    elevation: 0,
  },
  addToCartText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  errorMessage: {
    fontSize: 18,
    color: '#f00',
    textAlign: 'center',
    marginTop: 20,
  },
});
