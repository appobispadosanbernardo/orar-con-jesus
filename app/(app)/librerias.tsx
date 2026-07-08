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

export default function LibreriasScreen() {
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
          title: 'Librerías Católicas',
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
              name="bookshelf"
              size={52}
              color={Colors.primary}
            />

            <Text style={styles.title}>
              Librerías Católicas
            </Text>

            <Text style={styles.subtitle}>
              Encuentra Biblias, libros de espiritualidad,
              documentos de la Iglesia, liturgia,
              formación cristiana y mucho más.
            </Text>

          </View>

                    <TouchableOpacity
            style={styles.button}
            activeOpacity={0.8}
            onPress={() =>
              abrirLink('https://libreriasanbernardo.cl')
            }
          >
            <View style={styles.left}>
              <MaterialCommunityIcons
                name="book-open-variant"
                size={30}
                color={Colors.primary}
              />

              <View style={styles.textContainer}>
                <Text style={styles.buttonTitle}>
                  Librería San Bernardo
                </Text>

                <Text style={styles.buttonSubtitle}>
                  Biblias, libros de espiritualidad,
                  artículos religiosos y material pastoral.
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
              abrirLink('https://www.patris.cl')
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
                  Editorial Nueva Patris
                </Text>

                <Text style={styles.buttonSubtitle}>
                  Libros de formación cristiana,
                  espiritualidad y publicaciones
                  de autores católicos.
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
              abrirLink('https://sanpablochile.cl')
            }
          >
            <View style={styles.left}>
              <MaterialCommunityIcons
                name="bookshelf"
                size={30}
                color={Colors.primary}
              />

              <View style={styles.textContainer}>
                <Text style={styles.buttonTitle}>
                  San Pablo Chile
                </Text>

                <Text style={styles.buttonSubtitle}>
                  Biblias, catequesis, liturgia,
                  pastoral y recursos
                  para evangelizar.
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
              abrirLink('https://libreriaverbodivino.cl')
            }
          >
            <View style={styles.left}>
              <MaterialCommunityIcons
                name="library-shelves"
                size={30}
                color={Colors.primary}
              />

              <View style={styles.textContainer}>
                <Text style={styles.buttonTitle}>
                  Librería Verbo Divino
                </Text>

                <Text style={styles.buttonSubtitle}>
                  Sagrada Escritura, liturgia,
                  teología, formación bíblica
                  y pastoral.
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

const styles = StyleSheet.create({  container: {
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
    marginBottom: 12,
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

    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: {
      width: 0,
      height: 2,
    },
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
    marginTop: 4,
    fontSize: 14,
    lineHeight: 20,
    color: '#666',
  },
});