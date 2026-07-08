import React from 'react';
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { Link, Stack } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { Text } from '../../../components/Themed';
import Colors from '../../../constants/Colors';

const oraciones = [
  { titulo: 'Señal de la Cruz', ruta: '/(app)/oraciones-siempre/senal-cruz' },
  { titulo: 'Padre Nuestro', ruta: '/(app)/oraciones-siempre/padre-nuestro' },
  { titulo: 'Ave María', ruta: '/(app)/oraciones-siempre/ave-maria' },
  { titulo: 'Gloria', ruta: '/(app)/oraciones-siempre/gloria' },
  { titulo: 'Credo', ruta: '/(app)/oraciones-siempre/credo' },
  { titulo: 'Yo Confieso', ruta: '/(app)/oraciones-siempre/yo-confieso' },
  { titulo: 'Acto de Contrición', ruta: '/(app)/oraciones-siempre/acto-contricion' },
  { titulo: 'Ángel de la Guarda', ruta: '/(app)/oraciones-siempre/angel-guarda' },
  { titulo: 'Ángelus', ruta: '/(app)/oraciones-siempre/angelus' },
  { titulo: 'Regina Coeli', ruta: '/(app)/oraciones-siempre/regina-coeli' },
  { titulo: 'Ofrecimiento de Obras', ruta: '/(app)/oraciones-siempre/ofrecimiento-obras' },
  { titulo: 'Oración por el Papa', ruta: '/(app)/oraciones-siempre/oracion-papa' },
  { titulo: 'Oración por la Lluvia', ruta: '/(app)/oraciones-siempre/oracion-lluvia' },
  { titulo: 'Por las Vocaciones Sacerdotales', ruta: '/(app)/oraciones-siempre/vocaciones-sacerdotales' },
  { titulo: 'Por las Vocaciones Religiosas', ruta: '/(app)/oraciones-siempre/vocaciones-religiosas' },
];

export default function OracionesSiempreScreen() {
  return (
    <>
      <Stack.Screen
        options={{
          title: 'Oraciones de Siempre',
        }}
      />

      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.content}>

          {oraciones.map((item) => (
          <Link key={item.ruta} href={item.ruta as any} asChild>
            <TouchableOpacity style={styles.item}>
              <Text style={styles.itemText}>
                {item.titulo}
              </Text>
            </TouchableOpacity>
          </Link>
          ))}

        </ScrollView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    padding: 20,
  },

  item: {
    backgroundColor: Colors.white,
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },

  itemText: {
   fontSize: 22,
   color: Colors.primary,
    textAlign: 'center',
  },
});