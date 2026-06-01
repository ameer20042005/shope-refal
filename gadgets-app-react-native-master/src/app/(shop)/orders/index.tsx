import {
  ActivityIndicator,
  FlatList,
  ListRenderItem,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Link, Stack } from 'expo-router';
import { format } from 'date-fns';

import { Tables } from '../../../types/database.types';
import { getMyOrders } from '../../../api/api';

const statusLabels: { [key: string]: string } = {
  Pending: 'قيد الانتظار',
  Completed: 'مكتمل',
  Shipped: 'تم الشحن',
  InTransit: 'في الطريق',
};

const renderItem: ListRenderItem<Tables<'order'>> = ({ item }) => (
  <Link href={`/orders/${item.slug}`} asChild>
    <Pressable style={({ pressed }) => [styles.orderContainer, pressed && styles.orderPressed]}>
      <View style={styles.orderContent}>
        <View style={styles.orderDetailsContainer}>
          <Text style={styles.orderItem}>{item.slug}</Text>
          <Text style={styles.orderDetails}>{item.description}</Text>
          <Text style={styles.orderDate}>
            {format(new Date(item.created_at), 'dd/MM/yyyy')}
          </Text>
        </View>
        <View
          style={[styles.statusBadge, styles[`statusBadge_${item.status}`]]}
        >
          <Text style={styles.statusText}>
            {statusLabels[item.status] || item.status}
          </Text>
        </View>
      </View>
    </Pressable>
  </Link>
);

const Orders = () => {
  const { data: orders, error, isLoading } = getMyOrders();

  if (isLoading) return <ActivityIndicator size='large' color='#1BC464' style={styles.loader} />;

  if (error || !orders) return <Text style={styles.errorText}>خطأ: {error?.message}</Text>;

  if (!orders.length)
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyIcon}>📦</Text>
        <Text style={styles.emptyText}>لا توجد طلبات حتى الآن</Text>
      </View>
    );

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'طلباتي' }} />
      <FlatList
        data={orders}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

export default Orders;

const styles: { [key: string]: any } = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  listContent: {
    padding: 16,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#f00',
    textAlign: 'center',
    padding: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  emptyIcon: {
    fontSize: 56,
  },
  emptyText: {
    fontSize: 18,
    color: '#888',
    textAlign: 'center',
  },
  orderContainer: {
    backgroundColor: '#fff',
    padding: 16,
    marginVertical: 6,
    borderRadius: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 2,
  },
  orderPressed: {
    opacity: 0.85,
  },
  orderContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderDetailsContainer: {
    flex: 1,
    gap: 4,
  },
  orderItem: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111',
    textAlign: 'right',
  },
  orderDetails: {
    fontSize: 13,
    color: '#666',
    textAlign: 'right',
  },
  orderDate: {
    fontSize: 12,
    color: '#999',
    textAlign: 'right',
  },
  statusBadge: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginLeft: 10,
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#fff',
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
});
