import React from 'react';
import { StyleSheet, ScrollView, Pressable } from 'react-native';
import { Text, View } from '../../../../components/Themed';
import Colors from '../../../../constants/Colors';
import { Stack, router } from 'expo-router';

export default function SanJosemariaScreen() {
  return (
    <>
      <Stack.Screen
        options={{
          title: 'San Josemaría Escrivá',
          headerStyle: {
            backgroundColor: Colors.primary,
          },
          headerTintColor: Colors.white,
        }}
      />
      <ScrollView style={styles.container}>
        <View style={styles.content}>
          <View style={styles.headerCard}>
            <Text style={styles.mainTitle}>San Josemaría Escrivá</Text>
            <Text style={styles.subtitle}>(Canonizado el 6 de octubre de 2002)</Text>
          </View>

          <View style={styles.prayerCard}>
            <Text style={styles.prayer}>
              Oh Dios, que por mediación de la Santísima Virgen,{'\n'}
              otorgaste a San Josemaría, sacerdote,{'\n'}
              gracias innumerables,{'\n'}
              escogiéndole como instrumento fidelísimo,{'\n'}
              para fundar el Opus Dei,{'\n'}
              camino de santificación en el trabajo profesional{'\n'}
              y en el cumplimiento de los deberes ordinarios del cristiano:{'\n'}
              haz que yo sepa también convertir{'\n'}
              todos los momentos y circunstancias de mi vida{'\n'}
              en ocasión de amarte, y de servir con alegría{'\n'}
              y con sencillez a la Iglesia, al Romano Pontífice y a las almas,{'\n'}
              iluminando los caminos de la tierra{'\n'}
              con la luminaria de la fe y del amor.{'\n\n'}
              Concédeme por la intercesión de San Josemaría{'\n'}
              el favor que te pido... (pídase). Así sea.{'\n\n'}
              Padre Nuestro, Ave María, Gloria.
            </Text>
          </View>

          <Pressable 
            style={styles.button}
            onPress={() => router.back()}
          >
            <Text style={styles.buttonText}>Volver al listado</Text>
          </Pressable>
        </View>
      </ScrollView>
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
  headerCard: {
    backgroundColor: Colors.white,
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    alignItems: 'center',
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 5,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    fontStyle: 'italic',
    textAlign: 'center',
  },
  prayerCard: {
    backgroundColor: Colors.white,
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  prayer: {
    fontSize: 18,
    color: '#333',
    textAlign: 'center',
    lineHeight: 26,
  },
  button: {
    backgroundColor: Colors.primary,
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 30,
  },
  buttonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
}); 