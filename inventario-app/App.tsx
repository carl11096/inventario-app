import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { Trash, Plus } from 'lucide-react-native';

type Product = {
  id: string;
  name: string;
  quantity: number;
  description: string;
};

export default function App() {
  const [products, setProducts] = useState<Product[]>([
    { id: "1", name: "Laptop", quantity: 10, description: "Laptop de alto rendimiento" },
    { id: "2", name: "Mouse", quantity: 25, description: "Mouse óptico inalámbrico" },
    { id: "3", name: "Teclado", quantity: 15, description: "Teclado mecánico" },
  ]);
  
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [description, setDescription] = useState("");

  const handleAddProduct = () => {
    if (!name.trim()) {
      Alert.alert("Error", "Por favor ingrese un nombre de producto");
      return;
    }
    
    const newProduct: Product = {
      id: Date.now().toString(),
      name: name.trim(),
      quantity: parseInt(quantity) || 1,
      description: description.trim(),
    };
    
    setProducts([...products, newProduct]);
    setName("");
    setQuantity("1");
    setDescription("");
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(products.filter(product => product.id !== id));
  };

  const totalProducts = products.length;
  const totalQuantity = products.reduce((sum, product) => sum + product.quantity, 0);
  const lowStockItems = products.filter(p => p.quantity < 5).length;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Gestor de Inventario</Text>
        <Text style={styles.subtitle}>Administre sus productos de manera eficiente</Text>
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.formTitle}>Agregar Nuevo Producto</Text>
        
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Nombre del Producto</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Ingrese nombre del producto"
          />
        </View>
        
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Cantidad</Text>
          <TextInput
            style={styles.input}
            value={quantity}
            onChangeText={setQuantity}
            placeholder="Cantidad"
            keyboardType="numeric"
          />
        </View>
        
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Descripción</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={description}
            onChangeText={setDescription}
            placeholder="Ingrese descripción del producto"
            multiline
          />
        </View>
        
        <TouchableOpacity style={styles.addButton} onPress={handleAddProduct}>
          <Plus color="white" size={20} />
          <Text style={styles.addButtonText}>Agregar Producto</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.listContainer}>
        <Text style={styles.listTitle}>Inventario de Productos</Text>
        
        {products.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No hay productos en el inventario</Text>
            <Text style={styles.emptySubtext}>Agregue su primer producto</Text>
          </View>
        ) : (
          <View style={styles.table}>
            <View style={styles.tableHeader}>
              <Text style={[styles.tableHeaderText, styles.productColumn]}>Producto</Text>
              <Text style={[styles.tableHeaderText, styles.quantityColumn]}>Cantidad</Text>
              <Text style={[styles.tableHeaderText, styles.actionsColumn]}>Acciones</Text>
            </View>
            
            {products.map((product) => (
              <View key={product.id} style={styles.tableRow}>
                <View style={styles.productInfo}>
                  <Text style={styles.productName}>{product.name}</Text>
                  <Text style={styles.productDescription} numberOfLines={1}>
                    {product.description}
                  </Text>
                </View>
                
                <View style={styles.quantityContainer}>
                  <View style={[
                    styles.quantityBadge,
                    product.quantity < 5 ? styles.lowStock : styles.inStock
                  ]}>
                    <Text style={styles.quantityText}>{product.quantity}</Text>
                  </View>
                </View>
                
                <TouchableOpacity 
                  style={styles.deleteButton}
                  onPress={() => handleDeleteProduct(product.id)}
                >
                  <Trash color="#ef4444" size={20} />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Total Productos</Text>
          <Text style={styles.statValue}>{totalProducts}</Text>
        </View>
        
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Cantidad Total</Text>
          <Text style={styles.statValue}>{totalQuantity}</Text>
        </View>
        
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Productos Bajos</Text>
          <Text style={styles.statValue}>{lowStockItems}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
    padding: 16,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748b',
  },
  formContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f8fafc',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  addButton: {
    backgroundColor: '#3b82f6',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 14,
    borderRadius: 8,
    marginTop: 8,
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  listContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  listTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 16,
  },
  emptyContainer: {
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#94a3b8',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#cbd5e1',
  },
  table: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 8,
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#f1f5f9',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  tableHeaderText: {
    fontWeight: '600',
    color: '#475569',
  },
  tableRow: {
    flexDirection: 'row',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    alignItems: 'center',
  },
  productInfo: {
    flex: 1,
    marginRight: 8,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 4,
  },
  productDescription: {
    fontSize: 14,
    color: '#64748b',
  },
  quantityContainer: {
    width: 80,
    alignItems: 'center',
  },
  quantityBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  lowStock: {
    backgroundColor: '#fee2e2',
  },
  inStock: {
    backgroundColor: '#dcfce7',
  },
  quantityText: {
    fontSize: 14,
    fontWeight: '600',
  },
  deleteButton: {
    padding: 8,
  },
  productColumn: {
    flex: 1,
  },
  quantityColumn: {
    width: 80,
  },
  actionsColumn: {
    width: 60,
    textAlign: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    flex: 1,
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
  },
});