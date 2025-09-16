// src/hooks/useProducts.js
import { useEffect, useState, useCallback, useMemo } from "react";
import { getProducts, getProductById } from "../data/api";

export function useProducts() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todas");
  const [filters, setFilters] = useState({
    category: "",
    priceRange: { min: "", max: "" },
    sortBy: "name",
  });

  const load = useCallback(async (searchTerm = null) => {
    try {
      setLoading(true);
      setError("");

      let data;

      // Se houver termo de busca, verificar se é um ID numérico
      if (searchTerm && searchTerm.trim()) {
        const trimmedSearch = searchTerm.trim();

        // Verificar se é um ID (apenas números)
        if (/^\d+$/.test(trimmedSearch)) {
          // Busca por ID
          const product = await getProductById(parseInt(trimmedSearch));
          data = product ? [product] : [];
        } else {
          // Busca por nome
          data = await getProducts(trimmedSearch);
        }
      } else {
        // Carregar todos os produtos
        data = await getProducts();
      }

      setItems(data);
    } catch (e) {
      setError(e.message || "Falha ao carregar produtos");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Obter categorias únicas
  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(items.map((item) => item.category))];
    return ["Todas", ...uniqueCategories.sort()];
  }, [items]);

  // Filtrar e ordenar produtos (busca já foi feita na API)
  const filteredItems = useMemo(() => {
    let filtered = [...items];

    // Filtro por categoria (após busca na API)
    if (selectedCategory !== "Todas") {
      filtered = filtered.filter((item) => item.category === selectedCategory);
    }

    // Filtro por faixa de preço
    if (filters.priceRange.min) {
      filtered = filtered.filter(
        (item) => item.price >= parseFloat(filters.priceRange.min)
      );
    }
    if (filters.priceRange.max) {
      filtered = filtered.filter(
        (item) => item.price <= parseFloat(filters.priceRange.max)
      );
    }

    // Ordenação
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "calories":
          const aCalories = parseFloat(a.calories?.replace(" kcal", "") || "0");
          const bCalories = parseFloat(b.calories?.replace(" kcal", "") || "0");
          return aCalories - bCalories;
        default:
          return 0;
      }
    });

    return filtered;
  }, [items, selectedCategory, filters]);

  const handleSearch = useCallback(
    (text) => {
      setSearchText(text);
      // Fazer busca na API quando o usuário digitar
      if (text.trim()) {
        load(text.trim());
      } else {
        load(); // Carregar todos os produtos se campo estiver vazio
      }
    },
    [load]
  );

  const handleCategorySelect = useCallback((category) => {
    setSelectedCategory(category);
  }, []);

  const handleApplyFilters = useCallback((newFilters) => {
    setFilters(newFilters);
  }, []);

  const clearFilters = useCallback(() => {
    setSearchText("");
    setSelectedCategory("Todas");
    setFilters({
      category: "",
      priceRange: { min: "", max: "" },
      sortBy: "name",
    });
    // Recarregar todos os produtos
    load();
  }, [load]);

  return {
    items: filteredItems,
    allItems: items,
    categories,
    loading,
    error,
    reload: load,
    searchText,
    selectedCategory,
    filters,
    handleSearch,
    handleCategorySelect,
    handleApplyFilters,
    clearFilters,
  };
}
