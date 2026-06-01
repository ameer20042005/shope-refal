import { Redirect, Stack, useLocalSearchParams } from 'expo-router';
import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { getMyOrder } from '../../../api/api';
import { format } from 'date-fns';

const statusLabels: { [key: string]: string } = {
  Pending: 'قيد الانتظار',
  Completed: 'مكتمل',
  Shipped: 'تم الشحن',
  InTransit: 'في الطريق',
};

const OrderDetails = () => {
  const { slug } = useLocalSearchParams<{ slug: string }>();

  const { data: order, error, isLoading } = getMyOrder(slug);

  if (isLoading) return <ActivityIndicator size='large' color='#1BC464' style={{ flex: 1 }} />;

  if (error || !order) return <Text style={styles.errorText}>خطأ: {error?.message}</Text>;

  const orderItems = order.order_items.map((orderItem: any) => {
    return {
      id: orderItem.id,
      title: orderItem.products.title,
      heroImage: orderItem.products.heroImage,
      price: orderItem.products.price,
      quantity: orderItem.quantity,
    };
  });

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: `تفاصيل الطلب` }} />

      <View style={styles.orderHeader}>
        <Text style={styles.orderSlug}>{order.slug}</Text>
        {order.description ? (
          <Text style={styles.description}>{order.description}</Text>
        ) : null}

        <View style={styles.metaRow}>
          <View style={[styles.statusBadge, styles[`statusBadge_${order.status}`]]}>
            <Text style={styles.statusText}>
              {statusLabels[order.status] || order.status}
            </Text>
          </View>
          <Text style={styles.date}>
            {format(new Date(order.created_at), 'dd/MM/yyyy')}
          </Text>
        </View>
      </View>

      <Text style={styles.itemsTitle}>المنتجات المطلوبة ({orderItems.length})</Text>

      <FlatList
        data={orderItems}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.orderItem}>
            <Image source={{ uri: item.heroImage }} style={styles.heroImage} />
            <View style={styles.itemInfo}>
              <Text style={styles.itemName}>{item.title}</Text>
              <Text style={styles.itemPrice}>السعر: {item.price} $</Text>
              <Text style={styles.itemQuantity}>الكمية: {item.quantity}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
};

export default OrderDetails;

const styles: { [key: string]: any } = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  errorText: {
    fontSize: 16,
    color: '#f00',
    textAlign: 'center',
    padding: 20,
  },
  orderHeader: {
    backgroundColor: '#fff',
    margin: 16,
    borderRadius: 14,
    padding: 16,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 2,
  },
  orderSlug: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'right',
    color: '#111',
  },
  description: {
    fontSize: 14,
    color: '#666',
    textAlign: 'right',
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  statusBadge: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  statusBadge_Pending: {
    backgroundColor: '#f59e0b',
  },
  statusBadge_Completed: {
    backgroundColor: '#1BC464',
  },
  statusBadge_Shipped: {
    backgroundColor: '#3b82f6',
  },
  statusBadge_InTransit: {
    backgroundColor: '#8b5cf6',
  },
  statusText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },
  date: {
    fontSize: 13,
    color: '#888',
  },
  itemsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'right',
    paddingHorizontal: 16,
    marginBottom: 4,
    color: '#222',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  orderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 14,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  heroImage: {
    width: 90,
    height: 90,
    borderRadius: 10,
    backgroundColor: '#f0f0f0',
  },
  itemInfo: {
    flex: 1,
    gap: 4,
    alignItems: 'flex-end',
  },
  itemName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#111',
    textAlign: 'right',
  },
  itemPrice: {
    fontSize: 14,
    color: '#1BC464',
    fontWeight: '600',
  },
  itemQuantity: {
    fontSize: 13,
    color: '#888',
  },
});
