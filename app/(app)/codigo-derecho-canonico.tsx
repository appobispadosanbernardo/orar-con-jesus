import React, { useEffect } from 'react';
import { Linking, View, ActivityIndicator, StyleSheet } from 'react-native';
import { Stack } from 'expo-router';
import Colors from '../../constants/Colors';

export default function CodigoDerechoCanonicoScreen() {
  useEffect(() => {
    Linking.openURL(
      'https://www.vatican.va/archive/cod-iuris-canonici/cic_index_sp.html'
    );
  }, []);

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: 'Código de Derecho Canónico',
          headerStyle: { backgroundColor: Colors.primary },
          headerTintColor: '#fff',
        }}
      />

      <ActivityIndicator
        size="large"
        color={Colors.primary}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
});