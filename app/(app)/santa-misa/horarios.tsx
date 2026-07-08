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

import { Text, View } from '../../../components/Themed';
import Colors from '../../../constants/Colors';

export default function HorariosMisaScreen() {
  const abrirLink = async (url: string) => {
    try {
      const supported = await Linking.canOpenURL(url);

      if (!supported) {
        Alert.alert(
          'No se pudo abrir el sitio',
          'Verifica tu conexión a Internet.'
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
          title: 'Horarios de Misa',
        }}
      />

      <ScrollView style={styles.container}>
        <View style={styles.content}>

          <View style={styles.header}>
            <MaterialCommunityIcons
              name="church"
              size={46}
              color={Colors.primary}
            />

            <Text style={styles.title}>
              Horarios de Misa
            </Text>

            <Text style={styles.subtitle}>
              Descarga la aplicación <Text style={{ fontWeight: 'bold' }}>Horarios de Misa</Text> para consultar horarios de celebración de la Santa Misa en cualquier lugar del mundo.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={() =>
              abrirLink(
                'https://apps.apple.com/us/app/catholic-mass-times/id789923520'
              )
            }
          >
            <MaterialCommunityIcons
              name="apple"
              size={32}
              color={Colors.primary}
            />

            <View style={styles.buttonTextContainer}>
              <Text style={styles.buttonTitle}>
                Descargar para iPhone
              </Text>

              <Text style={styles.buttonSubtitle}>
                Abrir App Store.
              </Text>
            </View>

            <MaterialCommunityIcons
              name="chevron-right"
              size={28}
              color="#999"
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={() =>
              abrirLink(
                'https://play.google.com/store/apps/details?id=com.itsharedservices.hdsmyc.app&pcampaignid=web_share'
              )
            }
          >
            <MaterialCommunityIcons
              name="google-play"
              size={32}
              color={Colors.primary}
            />

            <View style={styles.buttonTextContainer}>
              <Text style={styles.buttonTitle}>
                Descargar para Android
              </Text>

              <Text style={styles.buttonSubtitle}>
                Abrir Google Play.
              </Text>
            </View>

            <MaterialCommunityIcons
              name="chevron-right"
              size={28}
              color="#999"
            />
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

  header: {
    alignItems: 'center',
    marginBottom: 30,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.secondary,
    marginTop: 10,
    marginBottom: 10,
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 16,
    color: Colors.text,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 10,
  },

  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: 18,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#ECECEC',
    elevation: 3,
  },

  buttonTextContainer: {
    flex: 1,
    marginLeft: 15,
    backgroundColor: 'transparent',
  },

  buttonTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.secondary,
    marginBottom: 4,
  },

  buttonSubtitle: {
    fontSize: 14,
    color: '#666',
  },
});