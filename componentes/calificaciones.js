import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import axios from 'axios';

export default function Calificaciones({ onSalir, onIrPelicula }) {
  const [peliculas, setPeliculas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const cargarPeliculas = async () => {
    setLoading(true);
    try {
      const resp = await axios.get('http://localhost:3000/api/peliculas');
      setPeliculas(resp.data || []);
    } catch (error) {
      console.error('Error al cargar películas:', error);
      Alert.alert('Error', 'Ocurrió un error al obtener las películas');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Cargar al montar
    cargarPeliculas();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      const resp = await axios.get('http://localhost:3000/api/peliculas');
      setPeliculas(resp.data || []);
    } catch (error) {
      console.error('Error al refrescar:', error);
      Alert.alert('Error', 'No se pudo refrescar la lista');
    } finally {
      setRefreshing(false);
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      {item.imagen ? (
        <Image source={{ uri: item.imagen }} style={styles.imagen} resizeMode="cover" />
      ) : (
        <View style={[styles.imagen, styles.imagenPlaceholder]}>
          <Text style={styles.imagenPlaceholderText}>No Img</Text>
        </View>
      )}
      <View style={styles.info}>
        <Text style={styles.titulo}>{item.titulo}</Text>
        <Text style={styles.descripcion}>{item.descripcion}</Text>
        <Text style={styles.calificacion}>⭐ {item.calificacion}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Lista de Películas</Text>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity style={styles.controlButton} onPress={cargarPeliculas}>
          <Text style={styles.controlButtonText}>Cargar Películas</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.controlButton} onPress={onIrPelicula}>
          <Text style={styles.controlButtonText}>Ir a Película</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.controlButton, styles.salir]} onPress={onSalir}>
          <Text style={styles.controlButtonText}>Salir</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color="#007bff" />
        </View>
      ) : (
        <FlatList
          data={peliculas}
          keyExtractor={(item) => item._id || item.id || String(Math.random())}
          renderItem={renderItem}
          contentContainerStyle={peliculas.length === 0 && styles.emptyContainer}
          ListEmptyComponent={<Text style={styles.emptyText}>No hay películas. Pulsa "Cargar Películas" para intentar de nuevo.</Text>}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: { padding: 16, backgroundColor: '#f7f7f7', borderBottomWidth: 1, borderColor: '#eee' },
  headerTitle: { fontSize: 20, fontWeight: '700', textAlign: 'center' },
  controls: { flexDirection: 'row', justifyContent: 'space-around', padding: 12, backgroundColor: '#fff' },
  controlButton: { backgroundColor: '#007bff', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 6 },
  controlButtonText: { color: '#fff', fontWeight: '600' },
  salir: { backgroundColor: '#dc3545' },
  item: { flexDirection: 'row', padding: 12, borderBottomWidth: 1, borderColor: '#eee', backgroundColor: '#fff' },
  imagen: { width: 100, height: 70, borderRadius: 6, marginRight: 12, backgroundColor: '#ddd' },
  imagenPlaceholder: { alignItems: 'center', justifyContent: 'center' },
  imagenPlaceholderText: { color: '#666' },
  info: { flex: 1 },
  titulo: { fontSize: 16, fontWeight: '700', marginBottom: 4 },
  descripcion: { color: '#444', marginBottom: 6 },
  calificacion: { color: '#333', fontWeight: '600' },
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  emptyText: { color: '#666', textAlign: 'center' },
});
