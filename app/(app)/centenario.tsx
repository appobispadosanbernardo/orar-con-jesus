import React from 'react';
import {
  Linking,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Stack } from 'expo-router';
import { Text, View } from '../../components/Themed';
import Colors from '../../constants/Colors';

export default function CentenarioCoronacionVirgenCarmenScreen() {

  const abrirEspecial = () => {
    Linking.openURL(
      'https://www.obispadodesanbernardo.cl/2026/04/25/centenario-de-la-coronacion-de-la-virgen-del-carmen-madre-reina-y-patrona-de-chile/'
    );
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Centenario de la Coronación',
          headerStyle: {
            backgroundColor: Colors.primary,
          },
          headerTintColor: '#fff',
        }}
      />

      <ScrollView style={styles.container}>
        <View style={styles.content}>

          <Image
            source={require('../../assets/images/centenario-virgen-carmen.jpg')}
            style={styles.image}
            resizeMode="cover"
          />

          <Text style={styles.title}>
            Centenario de la Coronación de la Virgen del Carmen
          </Text>

          <Text style={styles.description}>
            En este Año Jubilar celebramos con profunda alegría el Centenario
            de la Coronación Canónica de Nuestra Señora del Carmen, Madre,
            Reina y Patrona de Chile.

            {"\n\n"}

            Durante este tiempo especial podrás conocer su historia, acceder
            a subsidios pastorales, noticias, celebraciones y recursos que
            ayudarán a vivir esta conmemoración en nuestras comunidades.
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={abrirEspecial}
          >
            <Text style={styles.buttonText}>
              Ir al Especial del Centenario
            </Text>
          </TouchableOpacity>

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

  image: {
    width: '100%',
    height: 260,
    borderRadius: 12,
    marginBottom: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.primary,
    textAlign: 'center',
    marginBottom: 18,
  },

  description: {
    fontSize: 17,
    lineHeight: 28,
    color: Colors.text,
    textAlign: 'justify',
    marginBottom: 30,
  },

  button: {
    backgroundColor: Colors.primary,
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 18,
  },
});