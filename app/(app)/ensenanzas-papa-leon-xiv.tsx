import React from 'react';
import {
  Alert,
  Linking,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Stack } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { Text, View } from '../../components/Themed';
import Colors from '../../constants/Colors';

export default function EnsenanzasPapaLeonXIVScreen() {
  const abrirLink = async (url: string) => {
    try {
      const supported = await Linking.canOpenURL(url);

      if (!supported) {
        Alert.alert(
          'Enlace no disponible',
          'No fue posible abrir el sitio web.'
        );
        return;
      }

      await Linking.openURL(url);
    } catch {
      Alert.alert(
        'Error',
        'No fue posible abrir el sitio web.'
      );
    }
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Enseñanzas del Papa León XIV',
          headerStyle: {
            backgroundColor: Colors.primary,
          },
          headerTintColor: '#fff',
        }}
      />

      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.content}>

          <View style={styles.header}>
            <MaterialCommunityIcons
              name="book-open-page-variant"
              size={52}
              color={Colors.primary}
            />

            <Text style={styles.title}>
              Enseñanzas del Papa León XIV
            </Text>

            <Text style={styles.subtitle}>
              Accede a los principales recursos para conocer el
              Magisterio y las enseñanzas del Santo Padre.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.button}
            activeOpacity={0.8}
            onPress={() =>
              abrirLink(
                'https://www.vatican.va/content/vatican/es.html'
              )
            }
          >
            <View style={styles.left}>
              <MaterialCommunityIcons
                name="web"
                size={30}
                color={Colors.primary}
              />

              <View style={styles.textContainer}>
                <Text style={styles.buttonTitle}>
                  Santa Sede
                </Text>

                <Text style={styles.buttonSubtitle}>
                  Sitio oficial del Vaticano.
                </Text>
              </View>
            </View>

            <MaterialCommunityIcons
              name="chevron-right"
              size={26}
              color="#999"
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            activeOpacity={0.8}
            onPress={() =>
              abrirLink(
                'https://www.obispadodesanbernardo.cl/magisterio-esencial/'
              )
            }
          >
            <View style={styles.left}>
              <MaterialCommunityIcons
                name="book-open-page-variant"
                size={30}
                color={Colors.primary}
              />

              <View style={styles.textContainer}>
                <Text style={styles.buttonTitle}>
                  Magisterio Esencial
                </Text>

                <Text style={styles.buttonSubtitle}>
                  Documentos fundamentales del Magisterio.
                </Text>
              </View>
            </View>

            <MaterialCommunityIcons
              name="chevron-right"
              size={26}
              color="#999"
            />
          </TouchableOpacity>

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
    padding: 16,
    paddingBottom: 40,
  },

  header: {
    alignItems: 'center',
    marginBottom: 30,
  },

  title: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.secondary,
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 16,
    color: Colors.text,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 10,
  },

  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#ECECEC',
    elevation: 3,
  },

  left: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  textContainer: {
    marginLeft: 14,
    flex: 1,
  },

  buttonTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.secondary,
  },

  buttonSubtitle: {
    marginTop: 3,
    fontSize: 14,
    color: '#666',
  },
});