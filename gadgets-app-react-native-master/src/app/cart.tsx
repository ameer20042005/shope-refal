import {
  View,
  Text,
  StyleSheet,
  Alert,
  Platform,
  TouchableOpacity,
  FlatList,
  Image,
} from 'react-native';
import { useCartStore } from '../store/cart-store';
import { StatusBar } from 'expo-status-bar';
import { createOrder, createOrderItem } from '../api/api';
import { FontAwesome } from '@expo/vector-icons';

type CartItemType = {
  id: number;
  title: string;
  heroImage: string;
  price: number;
  quantity: number;
  maxQuantity: number;
};

type CartItemProps = {
  item: CartItemType;
  onRemove: (id: number) => void;
  onIncrement: (id: number) => void;
  onDecrement: (id: number) => void;
};

const CartItem = ({
  item,
  onDecrement,
  onIncrement,
  onRemove,
}: CartItemProps) => {
  return (
    <View style={styles.cartItem}>
      <Image source={{ uri: item.heroImage }} style={styles.itemImage} />
      <View style={styles.itemDetails}>
        <Text style={styles.itemTitle} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.itemPrice}>{item.price.toFixed(2)} $</Text>
        <View style={styles.quantityContainer}>
          <TouchableOpacity
            onPress={() => onDecrement(item.id)}
            style={styles.quantityButton}
          >
            <Text style={styles.quantityButtonText}>−</Text>
          </TouchableOpacity>
          <Text style={styles.itemQuantity}>{item.quantity}</Text>
          <TouchableOpacity
            onPress={() => onIncrement(item.id)}
            style={styles.quantityButton}
          >
            <Text style={styles.quantityButtonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity
        onPress={() => onRemove(item.id)}
        style={styles.removeButton}
      >
        <FontAwesome name='trash' size={18} color='#fff' />
      </TouchableOpacity>
    </View>
  );
};

export default function Cart() {
  const {
    items,
    removeItem,
    incrementItem,
    decrementItem,
    getTotalPrice,
    resetCart,
  } = useCartStore();

  const { mutateAsync: createSupabaseOrder } = createOrder();
  const { mutateAsync: createSupabaseOrderItem } = createOrderItem();

  const handleCheckout = async () => {
    if (items.length === 0) {
      Alert.alert('السلة فارغة', 'يرجى إضافة منتجات قبل الطلب');
      return;
    }

    Alert.alert(
      'تأكيد الطلب',
      `هل تريد تأكيد الطلب؟\nسيتم الدفع عند الاستلام\nالإجمالي: ${getTotalPrice()} $`,
      [
        { text: 'إلغاء', style: 'cancel' },
        {
          text: 'تأكيد',
          onPress: async () => {
            const totalPrice = parseFloat(getTotalPrice());
            try {
              await createSupabaseOrder(
                { totalPrice },
                {
                  onSuccess: data => {
                    createSupabaseOrderItem(
                      items.map(item => ({
                        orderId: data.id,
                        productId: item.id,
                        quantity: item.quantity,
                      })),
                      {
                        onSuccess: () => {
                          Alert.alert(
                            'تم تأكيد الطلب',
                            'سيتم التواصل معك لتحديد موعد التسليم. الدفع عند الاستلام.',
                            [{ text: 'حسناً' }]
                          );
                          resetCart();
                        },
                      }
                    );
                  },
                }
              );
            } catch (error) {
              console.error(error);
              Alert.alert('خطأ', 'حدث خطأ أثناء إنشاء الطلب، يرجى المحاولة مجدداً');
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar style={Platform.OS === 'ios' ? 'light' : 'auto'} />

      {items.length === 0 ? (
        <View style={styles.emptyContainer}>
          <FontAwesome name='shopping-cart' size={70} color='#ddd' />
          <Text style={styles.emptyText}>سلتك فارغة</Text>
          <Text style={styles.emptySubText}>أضف منتجات لتبدأ التسوق</Text>
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <CartItem
              item={item}
              onRemove={removeItem}
              onIncrement={incrementItem}
              onDecrement={decrementItem}
            />
          )}
          contentContainerStyle={styles.cartList}
        />
      )}

      <View style={styles.footer}>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>الإجمالي</Text>
          <Text style={styles.totalText}>{getTotalPrice()} $</Text>
        </View>

        <View style={styles.codBadge}>
          <FontAwesome name='money' size={16} color='#1BC464' />
          <Text style={styles.codText}>الدفع عند الاستلام</Text>
        </View>

        <TouchableOpacity
          onPress={handleCheckout}
          style={[styles.checkoutButton, items.length === 0 && styles.checkoutButtonDisabled]}
          disabled={items.length === 0}
        >
          <Text style={styles.checkoutButtonText}>تأكيد الطلب</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 16,
  },
  cartList: {
    paddingVertical: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  emptyText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#888',
  },
  emptySubText: {
    fontSize: 15,
    color: '#bbb',
  },
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    padding: 12,
    borderRadius: 14,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 2,
    gap: 10,
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
    backgroundColor: '#f0f0f0',
  },
  itemDetails: {
    flex: 1,
    gap: 4,
  },
  itemTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#222',
    textAlign: 'right',
  },
  itemPrice: {
    fontSize: 15,
    color: '#1BC464',
    fontWeight: 'bold',
    textAlign: 'right',
  },
  itemQuantity: {
    fontSize: 16,
    color: '#333',
    fontWeight: 'bold',
    minWidth: 30,
    textAlign: 'center',
  },
  removeButton: {
    padding: 10,
    backgroundColor: '#ff5252',
    borderRadius: 10,
  },
  footer: {
    borderTopWidth: 1,
    borderColor: '#eee',
    paddingVertical: 16,
    gap: 12,
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 5,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  totalLabel: {
    fontSize: 18,
    color: '#444',
    fontWeight: '600',
  },
  totalText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111',
  },
  codBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f0fdf4',
    borderRadius: 10,
    paddingVertical: 8,
    gap: 8,
    borderWidth: 1,
    borderColor: '#bbf7d0',
  },
  codText: {
    fontSize: 15,
    color: '#1BC464',
    fontWeight: '600',
  },
  checkoutButton: {
    backgroundColor: '#1BC464',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    shadowColor: '#1BC464',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  checkoutButtonDisabled: {
    backgroundColor: '#ccc',
    shadowOpacity: 0,
    elevation: 0,
  },
  checkoutButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 8,
  },
  quantityButton: {
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 14,
    backgroundColor: '#e8e8e8',
  },
  quantityButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    lineHeight: 22,
  },
});
