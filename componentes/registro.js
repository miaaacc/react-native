import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  SafeAreaView
} from 'react-native';
import axios from 'axios';
import Popup from './popup';

const RANDOM_BG = 'https://picsum.photos/800/1600';

export default function Registro({ muestralogin }) {
  const [nombre, setNombre] = useState('');
  const [email, setCorreo] = useState('');
  const [clave, setClave] = useState('');
  const [visible, setVisible] = useState(false);
  const [mensaje, setMensaje] = useState('');

  const mostrar = (msg) => {
    setMensaje(msg);
    setVisible(true);
  };

  const registrar = async () => {
    try {
      await axios.post('http://localhost:3000/api/usuarios', { nombre, email, clave });
      mostrar('Usuario registrado correctamente');
      muestralogin(); // Volvemos a la pantalla de login
    } catch {
      mostrar('Error al registrar usuario');
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ImageBackground source={{ uri: RANDOM_BG }} style={styles.fondo}>
        <View style={styles.overlay}>
          <Text style={styles.titulo}>Registro de Estudiante</Text>
          <TextInput
            style={styles.input}
            placeholder="Nombre Completo"
            value={nombre}
            onChangeText={setNombre}
            placeholderTextColor="#fff"
          />
          <TextInput
            style={styles.input}
            placeholder="Correo"
            value={email}
            onChangeText={setCorreo}
            placeholderTextColor="#fff"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <TextInput
            style={styles.input}
            placeholder="Clave"
            value={clave}
            onChangeText={setClave}
            placeholderTextColor="#fff"
            secureTextEntry={true}
          />
          <TouchableOpacity style={styles.boton} onPress={registrar}>
            <Text style={styles.textoBoton}>Registrar</Text>
          </TouchableOpacity>
        </View>
        <Popup visible={visible} msg={mensaje} onClose={() => setVisible(false)} />
      </ImageBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fondo: { flex: 1, justifyContent: 'center' },
  overlay: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: 'rgba(0,0,0,0.4)' },
  titulo: { fontSize: 28, textAlign: 'center', marginBottom: 20, color: '#fff', fontWeight: 'bold' },
  input: { borderWidth: 1, borderColor: '#fff', marginBottom: 15, padding: 10, borderRadius: 5, color: '#fff' },
  boton: { backgroundColor: '#28a745', padding: 15, borderRadius: 5 },
  textoBoton: { color: '#fff', textAlign: 'center', fontWeight: 'bold' }
});
