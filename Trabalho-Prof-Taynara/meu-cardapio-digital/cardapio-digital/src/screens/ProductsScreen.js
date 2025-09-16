// src/screens/ProductsScreen.js
import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
  Button,
} from "react-native";
import { useProducts } from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import CategoryTabs from "../components/CategoryTabs";
import FilterModal from "../components/FilterModal";

export default function ProductsScreen() {
  const {
    items,
    categories,
    loading,
    error,
    reload,
    searchText,
    selectedCategory,
    filters,
    handleSearch,
    handleCategorySelect,
    handleApplyFilters,
    clearFilters,
  } = useProducts();

  const [showFilters, setShowFilters] = useState(false);

  // Carregamento inicial
  if (loading && items.length === 0) {
    return (
      <SafeAreaView style={styles.containerCenter}>
        <ActivityIndicator size="large" />
        <Text style={styles.infoText}>Carregando produtos...</Text>
      </SafeAreaView>
    );
  }

  // Erro inicial (sem dados)
  if (error && items.length === 0) {
    return (
      <SafeAreaView style={styles.containerCenter}>
        <Text style={[styles.infoText, { color: "red", textAlign: "center" }]}>
          {error}
        </Text>

        <View style={{ height: 12 }} />
        <Button title="Tentar novamente" onPress={reload} />

        <View style={{ height: 12 }} />
        <Text style={styles.hint}>
          Verifique o API_URL em{" "}
          <Text style={styles.code}>src/data/config.js</Text> e teste a rota{" "}
          <Text style={styles.code}>/products</Text> no navegador do
          emulador/celular.
        </Text>
      </SafeAreaView>
    );
  }

  const handleFilterPress = () => {
    setShowFilters(true);
  };

  const handleCloseFilters = () => {
    setShowFilters(false);
  };

  // Lista de produtos
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Cardápio Digital</Text>
        <Button title="Recarregar" onPress={reload} />
      </View>

      {/* Barra de busca */}
      <SearchBar
        onSearch={handleSearch}
        onFilter={handleFilterPress}
        placeholder="Buscar por nome ou ID do produto..."
      />

      {/* Categorias */}
      <CategoryTabs
        categories={categories}
        selectedCategory={selectedCategory}
        onCategorySelect={handleCategorySelect}
      />

      {/* Contador de resultados */}
      <View style={styles.resultsContainer}>
        <Text style={styles.resultsText}>
          {items.length} produto{items.length !== 1 ? "s" : ""} encontrado
          {items.length !== 1 ? "s" : ""}
          {searchText && ` para "${searchText}"`}
          {selectedCategory !== "Todas" && ` em ${selectedCategory}`}
        </Text>
      </View>

      {/* Se houver erro durante um refresh, mas já temos dados, mostra um aviso */}
      {!!error && items.length > 0 && (
        <View style={styles.bannerError}>
          <Text style={styles.bannerErrorText}>{error}</Text>
        </View>
      )}

      <FlatList
        data={items}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <ProductCard product={item} />}
        contentContainerStyle={
          items.length === 0 ? styles.listEmpty : styles.list
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              {searchText || selectedCategory !== "Todas"
                ? "Nenhum produto encontrado com os filtros aplicados."
                : "Nenhum produto cadastrado."}
            </Text>
            {(searchText || selectedCategory !== "Todas") && (
              <Button title="Limpar filtros" onPress={clearFilters} />
            )}
          </View>
        }
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={reload} />
        }
      />

      {/* Modal de filtros */}
      <FilterModal
        visible={showFilters}
        onClose={handleCloseFilters}
        onApplyFilters={handleApplyFilters}
        categories={categories.filter((cat) => cat !== "Todas")}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  containerCenter: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    backgroundColor: "#f7f7f7",
  },
  container: {
    flex: 1,
    backgroundColor: "#f7f7f7",
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#333",
  },
  resultsContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  resultsText: {
    fontSize: 14,
    color: "#666",
    fontStyle: "italic",
  },
  list: { paddingBottom: 16 },
  listEmpty: { flexGrow: 1, justifyContent: "center" },
  emptyContainer: {
    alignItems: "center",
    padding: 32,
    backgroundColor: "#fff",
    marginHorizontal: 16,
    borderRadius: 12,
    marginTop: 20,
  },
  emptyText: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 16,
  },
  infoText: { marginTop: 10, fontSize: 14 },
  hint: { fontSize: 12, color: "#555", textAlign: "center" },
  code: { fontFamily: "monospace" },
  bannerError: {
    marginHorizontal: 16,
    marginBottom: 8,
    padding: 8,
    backgroundColor: "#ffe6e6",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ffcccc",
  },
  bannerErrorText: { color: "#b30000", fontSize: 12 },
});
