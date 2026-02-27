import { useState, useEffect } from "react";
import { Category, CategoryFormData } from "@/lib/types";
import { categoryApi } from "@/lib/api";
import toast from "react-hot-toast";

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const data = await categoryApi.getAll();
      setCategories(data);
    } catch {
      toast.error("Failed to fetch categories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const createCategory = async (data: CategoryFormData) => {
    try {
      const category = await categoryApi.create(data);
      setCategories(prev => [...prev, category]);
      toast.success("Category created!");
      return category;
    } catch {
      toast.error("Failed to create category");
    }
  };

  const updateCategory = async (id: number, data: Partial<CategoryFormData>) => {
    try {
      const updated = await categoryApi.update(id, data);
      setCategories(prev => prev.map(c => c.id === id ? updated : c));
      toast.success("Category updated!");
      return updated;
    } catch {
      toast.error("Failed to update category");
    }
  };

  const deleteCategory = async (id: number) => {
    try {
      await categoryApi.delete(id);
      setCategories(prev => prev.filter(c => c.id !== id));
      toast.success("Category deleted!");
    } catch {
      toast.error("Failed to delete category");
    }
  };

  return {
    categories,
    loading,
    fetchCategories,
    createCategory,
    updateCategory,
    deleteCategory,
  };
}