// src/components/ProductCard.js
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ProductCard({ product }) {
  const [showDetails, setShowDetails] = useState(false);

  const toggleDetails = () => {
    setShowDetails(!showDetails);
  };

  const formatPrice = (price) => {
    return `R$ ${Number(price).toFixed(2).replace(".", ",")}`;
  };

  const getCategoryIcon = (category) => {
    const icons = {
      Carnes: "restaurant",
      Peixes: "fish",
      Saladas: "leaf",
      Bebidas: "wine",
      Sobremesas: "ice-cream",
      Salgados: "fast-food",
      Lanches: "fast-food-outline",
      Pizzas: "pizza",
    };
    return icons[category] || "restaurant";
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.categoryBadge}>
          <Ionicons
            name={getCategoryIcon(product.category)}
            size={16}
            color="#FF6B6B"
          />
          <Text style={styles.categoryText}>{product.category}</Text>
        </View>
      </View>

      <View style={styles.imageContainer}>
        <Image
          source={{
            uri: `http://192.168.0.115:3333/images/${product.image}`,
            cache: "force-cache",
          }}
          style={styles.productImage}
          defaultSource={{
            uri: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2Y1ZjVmNSIvPgogIDx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM5OTk5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5JbWFnZW0gTmFvIERpc3BvbsOtdmVsPC90ZXh0Pgo8L3N2Zz4K",
          }}
          onError={() => console.log("Erro ao carregar imagem:", product.image)}
        />
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>{product.name}</Text>
        <Text style={styles.description}>{product.description}</Text>

        <View style={styles.priceContainer}>
          <Text style={styles.price}>{formatPrice(product.price)}</Text>
          {product.calories && (
            <Text style={styles.calories}>{product.calories}</Text>
          )}
        </View>

        <View style={styles.infoRow}>
          {product.preparationTime && (
            <View style={styles.infoItem}>
              <Ionicons name="time" size={14} color="#666" />
              <Text style={styles.infoText}>{product.preparationTime}</Text>
            </View>
          )}
          {product.servings && (
            <View style={styles.infoItem}>
              <Ionicons name="people" size={14} color="#666" />
              <Text style={styles.infoText}>{product.servings}</Text>
            </View>
          )}
        </View>

        {product.allergens &&
          product.allergens.length > 0 &&
          product.allergens[0] !== "Nenhum" && (
            <View style={styles.allergensContainer}>
              <Text style={styles.allergensLabel}>Alérgenos:</Text>
              <Text style={styles.allergensText}>
                {product.allergens.join(", ")}
              </Text>
            </View>
          )}

        <TouchableOpacity style={styles.detailsButton} onPress={toggleDetails}>
          <Text style={styles.detailsButtonText}>
            {showDetails ? "Menos detalhes" : "Mais detalhes"}
          </Text>
          <Ionicons
            name={showDetails ? "chevron-up" : "chevron-down"}
            size={16}
            color="#FF6B6B"
          />
        </TouchableOpacity>

        {showDetails && (
          <ScrollView style={styles.detailsContainer}>
            {product.ingredients && (
              <View style={styles.detailSection}>
                <Text style={styles.detailTitle}>Ingredientes:</Text>
                <Text style={styles.detailText}>
                  {product.ingredients.join(", ")}
                </Text>
              </View>
            )}

            {product.preparation && (
              <View style={styles.detailSection}>
                <Text style={styles.detailTitle}>Modo de Preparo:</Text>
                <Text style={styles.detailText}>{product.preparation}</Text>
              </View>
            )}

            {product.restrictions && product.restrictions.length > 0 && (
              <View style={styles.detailSection}>
                <Text style={styles.detailTitle}>Restrições:</Text>
                <Text style={styles.detailText}>
                  {product.restrictions.join(", ")}
                </Text>
              </View>
            )}
          </ScrollView>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    overflow: "hidden",
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  categoryBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "#FFF5F5",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#FFE0E0",
  },
  categoryText: {
    fontSize: 12,
    color: "#FF6B6B",
    fontWeight: "600",
    marginLeft: 6,
  },
  imageContainer: {
    height: 200,
    marginTop: 12,
  },
  productImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#333",
    marginBottom: 6,
  },
  description: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
    marginBottom: 12,
  },
  priceContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  price: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FF6B6B",
  },
  calories: {
    fontSize: 12,
    color: "#999",
    backgroundColor: "#F5F5F5",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  infoRow: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 12,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  infoText: {
    fontSize: 12,
    color: "#666",
  },
  allergensContainer: {
    backgroundColor: "#FFF8F8",
    padding: 8,
    borderRadius: 8,
    marginBottom: 12,
    borderLeftWidth: 3,
    borderLeftColor: "#FF6B6B",
  },
  allergensLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#FF6B6B",
    marginBottom: 2,
  },
  allergensText: {
    fontSize: 11,
    color: "#666",
  },
  detailsButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
    marginTop: 8,
    gap: 6,
  },
  detailsButtonText: {
    fontSize: 14,
    color: "#FF6B6B",
    fontWeight: "600",
  },
  detailsContainer: {
    maxHeight: 200,
    marginTop: 12,
  },
  detailSection: {
    marginBottom: 16,
  },
  detailTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  detailText: {
    fontSize: 13,
    color: "#666",
    lineHeight: 18,
  },
});
