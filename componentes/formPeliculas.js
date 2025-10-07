import React, { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import axios from 'axios';

export default function FormPeliculas({ onPeliculaEnviada, onIrCalificaciones }) {
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [calificacion, setCalificacion] = useState('');
  const [imagen, setImagen] = useState('');
  const [serverError, setServerError] = useState(null);
  const [lastRequest, setLastRequest] = useState(null);

  const manejarSubmit = async () => {
    // Validación básica
    if (!titulo.trim() || !descripcion.trim() || !calificacion.trim() || !imagen.trim()) {
      Alert.alert('Error', 'Por favor complete todos los campos');
      return;
    }
    const cal = Number(calificacion);
    if (Number.isNaN(cal) || !Number.isInteger(cal)) {
      Alert.alert('Error', 'La calificación debe ser un número entero');
      return;
    }

    // Enviamos tanto nombres en español como en inglés por compatibilidad con distintas APIs
    const datos = {
      // Spanish keys
      titulo: titulo.trim(),
      descripcion: descripcion.trim(),
      calificacion: cal,
      imagen: imagen.trim(),
      // English alternatives
      title: titulo.trim(),
      description: descripcion.trim(),
      rating: cal,
      image: imagen.trim(),
    };

    try {
      console.log('Enviando datos a /api/peliculas:', datos);
      setLastRequest(datos);
      const resp = await axios.post('http://localhost:3000/api/peliculas', datos, {
        headers: { 'Content-Type': 'application/json' },
      });

      if (resp.status >= 200 && resp.status < 300) {
        const resultado = resp.data || {};
        Alert.alert('Éxito', resultado.msg || 'Película registrada con éxito ✅');
        setServerError(null);
        // Reset campos
        setTitulo('');
        setDescripcion('');
        setCalificacion('');
        setImagen('');
  if (onPeliculaEnviada) onPeliculaEnviada(resultado);
  // Navegar a Calificaciones si se pasó la prop
  if (onIrCalificaciones) onIrCalificaciones();
      } else {
        const resultado = resp.data || {};
        setServerError(resultado);
        Alert.alert('Error', resultado.error || 'No se pudo registrar la película');
      }
    } catch (error) {
      console.error('Error al enviar película:', error);
      // Si el servidor respondió con un cuerpo (por ejemplo validación), muéstralo
      if (error.response) {
        console.error('Respuesta del servidor:', error.response.status, error.response.data);
        setServerError({ status: error.response.status, body: error.response.data });
        // Intentamos mostrar un mensaje amigable si viene en data
        const serverMsg = (error.response.data && (error.response.data.error || error.response.data.msg)) || JSON.stringify(error.response.data);
        Alert.alert('Error del servidor', serverMsg);
      } else {
        // Si no hay respuesta, es un problema de conexión
        // Nota: en emuladores Android usar 10.0.2.2 en lugar de localhost
        setServerError({ message: error.message || 'Sin respuesta del servidor' });
        Alert.alert('Error de conexión', 'Ocurrió un error al conectar con el servidor');
      }
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.titulo}>Registrar Película</Text>

        <Text style={styles.label}>Título</Text>
        <TextInput
          style={styles.input}
          placeholder="Título"
          placeholderTextColor="#999"
          value={titulo}
          onChangeText={setTitulo}
        />

        <Text style={styles.label}>Descripción</Text>
        <TextInput
          style={[styles.input, styles.textarea]}
          placeholder="Descripción"
          placeholderTextColor="#999"
          value={descripcion}
          onChangeText={setDescripcion}
          multiline
          numberOfLines={4}
        />

        <Text style={styles.label}>Calificación (entero)</Text>
        <TextInput
          style={styles.input}
          placeholder="Ej: 7"
          placeholderTextColor="#999"
          value={calificacion}
          onChangeText={setCalificacion}
          keyboardType='numeric'
        />

        <Text style={styles.label}>URL de la imagen</Text>
        <TextInput
          style={styles.input}
          placeholder="https://..."
          placeholderTextColor="#999"
          value={imagen}
          onChangeText={setImagen}
          autoCapitalize="none"
        />

        <TouchableOpacity style={styles.boton} onPress={manejarSubmit}>
          <Text style={styles.textoBoton}>Guardar Película</Text>
        </TouchableOpacity>
        {lastRequest && (
          <View style={styles.debugBox}>
            <Text style={styles.debugTitle}>Último payload enviado:</Text>
            <Text style={styles.debugText}>{JSON.stringify(lastRequest)}</Text>
          </View>
        )}
        {serverError && (
          <View style={styles.debugBoxError}>
            <Text style={styles.debugTitle}>Error servidor:</Text>
            <Text style={styles.debugText}>{JSON.stringify(serverError)}</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#fff', flexGrow: 1, justifyContent: 'center' },
  titulo: { fontSize: 24, fontWeight: '700', marginBottom: 20, textAlign: 'center' },
  label: { marginBottom: 6, color: '#333', fontWeight: '600' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
    marginBottom: 12,
    color: '#333',
    backgroundColor: '#fff'
  },
  textarea: { minHeight: 90, textAlignVertical: 'top' },
  boton: { backgroundColor: '#007bff', padding: 14, borderRadius: 6, marginTop: 8 },
  textoBoton: { color: '#fff', textAlign: 'center', fontWeight: '700' },
  debugBox: { marginTop: 12, padding: 8, backgroundColor: '#f1f1f1', borderRadius: 6 },
  debugBoxError: { marginTop: 12, padding: 8, backgroundColor: '#fdecea', borderRadius: 6, borderWidth: 1, borderColor: '#f5c2c0' },
  debugTitle: { fontWeight: '700', marginBottom: 4 },
  debugText: { fontSize: 12, color: '#333' },
});
