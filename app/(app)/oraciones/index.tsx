import React from 'react';
import { ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Link, Stack } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { Text, View } from '../../../components/Themed';
import Colors from '../../../constants/Colors';

export default function OracionesScreen() {
  return (
    <>
      <Stack.Screen
        options={{
          title: 'Oraciones',
          headerStyle: {
            backgroundColor: Colors.primary,
          },
          headerTintColor: '#fff',
        }}
      />

      <ScrollView style={styles.container}>
        <View style={styles.content}>

          <View style={styles.headerCard}>
            <MaterialCommunityIcons
              name="book-cross"
              size={52}
              color={Colors.primary}
            />

            <Text style={styles.title}>
              Oraciones
            </Text>

            <Text style={styles.description}>
              Encuentra aquí las principales oraciones de la tradición
              cristiana, organizadas por categorías para acompañar tu vida
              espiritual.
            </Text>
          </View>

          <Link href="/oraciones-siempre" asChild>
            <TouchableOpacity style={styles.optionCard}>
              <View style={styles.leftContent}>
                <MaterialCommunityIcons
                  name="book-cross"
                  size={28}
                  color={Colors.primary}
                />
                <Text style={styles.optionText}>
                  Oraciones de siempre
                </Text>
              </View>

              <MaterialCommunityIcons
                name="chevron-right"
                size={24}
                color="#999"
              />
            </TouchableOpacity>
          </Link>

          <Link href="/oraciones-noche" asChild>
            <TouchableOpacity style={styles.optionCard}>
              <View style={styles.leftContent}>
                <MaterialCommunityIcons
                  name="weather-night"
                  size={28}
                  color={Colors.primary}
                />
                <Text style={styles.optionText}>
                  Oraciones de la noche
                </Text>
              </View>

              <MaterialCommunityIcons
                name="chevron-right"
                size={24}
                color="#999"
              />
            </TouchableOpacity>
          </Link>

          <Link href="/oraciones-diversas" asChild>
            <TouchableOpacity style={styles.optionCard}>
              <View style={styles.leftContent}>
                <MaterialCommunityIcons
                  name="heart-outline"
                  size={28}
                  color={Colors.primary}
                />
                <Text style={styles.optionText}>
                  Oraciones diversas
                </Text>
              </View>

              <MaterialCommunityIcons
                name="chevron-right"
                size={24}
                color="#999"
              />
            </TouchableOpacity>
          </Link>

          <Link href="/oraciones-difuntos" asChild>
            <TouchableOpacity style={styles.optionCard}>
              <View style={styles.leftContent}>
                <MaterialCommunityIcons
                  name="cross"
                  size={28}
                  color={Colors.primary}
                />
                <Text style={styles.optionText}>
                  Oraciones por los difuntos
                </Text>
              </View>

              <MaterialCommunityIcons
                name="chevron-right"
                size={24}
                color="#999"
              />
            </TouchableOpacity>
          </Link>

          <Link href="/bendiciones" asChild>
            <TouchableOpacity style={styles.optionCard}>
              <View style={styles.leftContent}>
                <MaterialCommunityIcons
                  name="hand-heart"
                  size={28}
                  color={Colors.primary}
                />
                <Text style={styles.optionText}>
                  Bendiciones y otras oraciones
                </Text>
              </View>

              <MaterialCommunityIcons
                name="chevron-right"
                size={24}
                color="#999"
              />
            </TouchableOpacity>
          </Link>

        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },

  content: {
    padding: 20,
  },

  headerCard: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#ECECEC',
    elevation: 4,
  },

  title: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.primary,
    marginTop: 14,
    marginBottom: 12,
    textAlign: 'center',
  },

  description: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
  },

  optionCard: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 18,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ECECEC',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 3,
  },

  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    backgroundColor: 'transparent',
  },

  optionText: {
    marginLeft: 16,
    fontSize: 18,
    fontWeight: '600',
    color: Colors.secondary,
  },
});