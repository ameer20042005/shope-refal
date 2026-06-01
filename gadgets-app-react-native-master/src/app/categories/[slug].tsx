import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Redirect, Stack, useLocalSearchParams } from 'expo-router';

import { ProductListItem } from '../../components/product-list-item';
import { getCategoryAndProducts } from '../../api/api';

const Category = () => {
  const { slug } = useLocalSearchParams<{ slug: string }>();

  const { data, error, isLoading } = getCategoryAndProducts(slug);

  if (isLoading) return <ActivityIndicator size='large' color='#1BC464' />;
  if (error || !data) return <Text style={styles.errorText}>خطأ: {error?.message}</Text>;
  if (!data.category || !data.products) return <Redirect href='/404' />;

  const { category, products } = data;

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: category.name }} />
      <Image source={{ uri: category.imageUrl }} style={styles.categoryImage} />
      <Text style={styles.categoryName}>{category.name}</Text>
      <Text style={styles.productsCount}>{products.length} منتج</Text>
      <FlatList
        data={products}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => <ProductListItem product={item} />}
        numColumns={2}
        columnWrapperStyle={styles.productRow}
        contentContainerStyle={styles.productsList}
      />
    </View>
  );
};

export default Category;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 16,
  },
  errorText: {
    fontSize: 16,
    color: '#f00',
    textAlign: 'center',
    padding: 20,
  },
  categoryImage: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
    borderRadius: 16,
    marginBottom: 12,
  },
  categoryName: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 4,
    textAlign: 'right',
    color: '#111',
  },
  productsCount: {
    fontSize: 14,
    color: '#888',
    marginBottom: 12,
    textAlign: 'right',
  },
  productsList: {
    flexGrow: 1,
  },
  productRow: {
    justifyContent: 'space-between',
  },
  productContainer: {
    flex: 1,
    margin: 8,
  },
  productImage: {
    width: '100%',
    height: 150,
    resizeMode: 'cover',
    borderRadius: 8,
  },
  productTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 8,
  },
  productPrice: {
    fontSize: 14,
    color: '#888',
    marginTop: 4,
  },
});
