import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';


// Product information returned by the API
type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  rating: number;
  thumbnail: string;
};


// Products screen
export default function ProductsScreen({
  navigation,
}: any) {

  // Stores the products from the API
  const [products, setProducts] =
    useState<Product[]>([]);

  // Controls the loading indicator
  const [loading, setLoading] =
    useState(true);


  // Fetch products from DummyJSON
  const fetchProducts = async () => {

    try {

      // Request data from the REST API
      const response = await fetch(
        'https://dummyjson.com/products'
      );

      // Convert the response to JSON
      const data = await response.json();

      // Save the products
      setProducts(data.products);

    } catch (error) {

      console.log(
        'Error fetching products:',
        error
      );

    } finally {

      // Stop loading
      setLoading(false);
    }
  };


  // Fetch products when the screen opens
  useEffect(() => {

    fetchProducts();

  }, []);


  // Show loading screen
  if (loading) {

    return (
      <View style={styles.loadingContainer}>

        <ActivityIndicator
          size="large"
          color="#2196F3"
        />

        <Text style={styles.loadingText}>
          Loading products...
        </Text>

      </View>
    );
  }


  // Display each product
  const renderProduct = ({
    item,
  }: {
    item: Product;
  }) => {

    return (

      <View style={styles.card}>

        {/* Product thumbnail */}
        <Image
          source={{
            uri: item.thumbnail,
          }}
          style={styles.image}
        />


        {/* Product name */}
        <Text style={styles.title}>
          {item.title}
        </Text>


        {/* Product description */}
        <Text
          style={styles.description}
          numberOfLines={2}
        >
          {item.description}
        </Text>


        {/* Product price */}
        <Text style={styles.price}>
          ${item.price}
        </Text>


        {/* Product category */}
        <Text style={styles.category}>
          Category: {item.category}
        </Text>


        {/* Product rating */}
        <Text style={styles.rating}>
          ⭐ {item.rating}
        </Text>


        {/* View Details button */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => {

            // Navigate to ProductDetailsScreen
            // and send the selected product
            navigation.navigate(
              'ProductDetails',
              {
                product: item,
              }
            );

          }}
        >

          <Text style={styles.buttonText}>
            View Details
          </Text>

        </TouchableOpacity>

      </View>

    );
  };


  return (

    <FlatList

      // Product data
      data={products}

      // Unique key for every product
      keyExtractor={(item) =>
        item.id.toString()
      }

      // Display product cards
      renderItem={renderProduct}

      // Add spacing around the cards
      contentContainerStyle={
        styles.container
      }

    />

  );
}


const styles = StyleSheet.create({

  container: {
    padding: 15,
    backgroundColor: '#F5F5F5',
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  loadingText: {
    marginTop: 10,
    fontSize: 16,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,

    // Android shadow
    elevation: 4,
  },

  image: {
    width: '100%',
    height: 180,
    borderRadius: 10,
    resizeMode: 'cover',
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 10,
  },

  description: {
    fontSize: 14,
    color: '#555555',
    marginTop: 8,
    marginBottom: 8,
  },

  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2E7D32',
  },

  category: {
    fontSize: 14,
    color: '#555555',
    marginTop: 5,
  },

  rating: {
    fontSize: 15,
    marginTop: 5,
    marginBottom: 12,
  },

  button: {
    backgroundColor: '#2196F3',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

});