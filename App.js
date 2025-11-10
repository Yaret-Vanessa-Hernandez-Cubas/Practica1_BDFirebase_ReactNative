import React, { useState, useEffect } from 'react';
import { Text, View, StyleSheet, ScrollView } from 'react-native';

// Importa las funciones de Firestore y la configuración de tu app
import { getFirestore, collection, getDocs } from 'firebase/firestore';
import appFirebase from './credenciales'; // Asume que credenciales.js exporta 'appFirebase'

// Inicializa Firestore
const db = getFirestore(appFirebase);

export default function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const obtenerDocumentos = async () => {
      try {
        // Obtenemos la colección 'usuarios'
        const consulta = await getDocs(collection(db, 'Usuarios'));

        // Mapeamos los datos para incluirlos en el estado
        const datosUsuarios = consulta.docs.map(doc => ({
          id: doc.id,
          nombre: doc.data().Nombre,
          pasatiempo: doc.data().Pasatiempo,
        }));
        
        setUsuarios(datosUsuarios);
        setError(null);

      } catch (errorMessage) {
        // En caso de error (ej. reglas de seguridad, credenciales)
        console.error("Error al obtener documentos:", errorMessage);
        setError("Error al cargar los datos: " + errorMessage.message);
      }
    };

    obtenerDocumentos();
  }, []); // El array vacío asegura que se ejecute solo al montar el componente

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Prueba de Base de Datos - Usuarios Firestore</Text>
      
      {error && <Text style={styles.errorText}>{error}</Text>}

      <ScrollView>
        {usuarios.length > 0 ? (
          usuarios.map((usuario, index) => (
            <View key={index} style={styles.userItem}>
              <Text>
                <Text style={styles.boldText}>Nombre: </Text>
                {usuario.nombre}
              </Text>
              <Text>
                <Text style={styles.boldText}>Pasatiempo: </Text>
                {usuario.pasatiempo}
              </Text>
            </View>
          ))
        ) : (
          !error && <Text>Cargando usuarios o no se encontraron datos...</Text>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff', // Fondo blanco
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 50, // Espacio superior
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  userItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    width: '100%',
    backgroundColor: '#f9f9f9',
    marginBottom: 10,
    borderRadius: 5,
  },
  boldText: {
    fontWeight: 'bold',
  },
  errorText: {
    color: 'red',
    marginBottom: 15,
    textAlign: 'center',
  }
});