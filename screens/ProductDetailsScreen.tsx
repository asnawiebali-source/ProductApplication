import React from 'react';

import {
  ScrollView,
  View,
  Text,
  Image,
  StyleSheet,
} from 'react-native';


// Product information
type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  rating: number;
  thumbnail: string;
  brand?: string;
  stock: number;
  discountPercentage: number;
};


// Product Details Screen
export default function ProductDetailsScreen({
  route,
}: any) {

  // Get the product selected on the Products screen
  const { product }: { product: Product } =
    route.params;


  return (

    <ScrollView style={styles.container}>

      {/* Product image */}
      <Image
        source={{
          uri: product.thumbnail,
        }}
        style={styles.image}
      />


      {/* Product name */}
      <Text style={styles.title}>
        {product.title}
      </Text>


      {/* Product price */}
      <Text style={styles.price}>
        ${product.price}
      </Text>


      {/* Product rating */}
      <Text style={styles.rating}>
        ⭐ {product.rating}
      </Text>


      {/* Category */}
      <View style={styles.infoBox}>

        <Text style={styles.label}>
          Category
        </Text>

        <Text style={styles.value}>
          {product.category}
        </Text>

      </View>


      {/* Brand */}
      <View style={styles.infoBox}>

        <Text style={styles.label}>
          Brand
        </Text>

        <Text style={styles.value}>
          {product.brand || 'Not available'}
        </Text>

      </View>


      {/* Description */}
      <View style={styles.infoBox}>

        <Text style={styles.label}>
          Description
        </Text>

        <Text style={styles.value}>
          {product.description}
        </Text>

      </View>


      {/* Stock */}
      <View style={styles.infoBox}>

        <Text style={styles.label}>
          Stock
        </Text>

        <Text style={styles.value}>
          {product.stock}
        </Text>

      </View>


      {/* Discount */}
      <View style={styles.infoBox}>

        <Text style={styles.label}>
          Discount
        </Text>

        <Text style={styles.value}>
          {product.discountPercentage}%
        </Text>

      </View>


      {/* Product ID */}
      <View style={styles.infoBox}>

        <Text style={styles.label}>
          Product ID
        </Text>

        <Text style={styles.value}>
          {product.id}
        </Text>

      </View>

    </ScrollView>
  );
}


const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  image: {
    width: '100%',
    height: 280,
    resizeMode: 'cover',
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    margin: 15,
  },

  price: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginHorizontal: 15,
  },

  rating: {
    fontSize: 18,
    margin: 15,
  },

  infoBox: {
    backgroundColor: '#F5F5F5',
    marginHorizontal: 15,
    marginBottom: 12,
    padding: 15,
    borderRadius: 10,
  },

  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },

  value: {
    fontSize: 15,
    color: '#444444',
    lineHeight: 22,
  },

});