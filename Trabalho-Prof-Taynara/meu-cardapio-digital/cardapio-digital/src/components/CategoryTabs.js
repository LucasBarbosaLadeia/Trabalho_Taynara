import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

const CategoryTabs = ({ categories, selectedCategory, onCategorySelect }) => {
  const getCategoryIcon = (category) => {
    const icons = {
      Todas: "grid",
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

  const getCategoryColor = (category) => {
    const colors = {
      Todas: "#666",
      Carnes: "#E74C3C",
      Peixes: "#3498DB",
      Saladas: "#27AE60",
      Bebidas: "#9B59B6",
      Sobremesas: "#F39C12",
      Salgados: "#E67E22",
      Lanches: "#1ABC9C",
      Pizzas: "#E91E63",
    };
    return colors[category] || "#FF6B6B";
  };

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {categories.map((category) => {
          const isSelected = selectedCategory === category;
          const color = getCategoryColor(category);

          return (
            <TouchableOpacity
              key={category}
              style={[styles.tab, isSelected && { backgroundColor: color }]}
              onPress={() => onCategorySelect(category)}
            >
              <Ionicons
                name={getCategoryIcon(category)}
                size={20}
                color={isSelected ? "#fff" : color}
              />
              <Text
                style={[
                  styles.tabText,
                  isSelected && styles.selectedTabText,
                  !isSelected && { color },
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  scrollContent: {
    paddingHorizontal: 16,
    gap: 12,
  },
  tab: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 25,
    backgroundColor: "#f8f8f8",
    borderWidth: 1,
    borderColor: "#e0e0e0",
    gap: 8,
  },
  tabText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#666",
  },
  selectedTabText: {
    color: "#fff",
  },
});

export default CategoryTabs;
