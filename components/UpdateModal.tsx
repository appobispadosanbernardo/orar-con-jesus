import React, { useEffect, useState } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  Linking,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import Colors from '../constants/Colors';
import { UPDATE_INFO } from '../constants/updateInfo';

const STORAGE_KEY = 'last_update_seen';

export default function UpdateModal() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    checkVersion();
  }, []);

  const checkVersion = async () => {
    try {
      const lastSeen = await AsyncStorage.getItem(STORAGE_KEY);

      if (lastSeen !== UPDATE_INFO.version) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  };

  const closeModal = async () => {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        UPDATE_INFO.version
      );
    } catch {}

    setVisible(false);
  };

const updateApp = async () => {
  try {
    await AsyncStorage.setItem(
      STORAGE_KEY,
      UPDATE_INFO.version
    );
  } catch {}

  setVisible(false);

  const url =
    Platform.OS === 'ios'
      ? UPDATE_INFO.iosUrl
      : UPDATE_INFO.androidUrl;

  if (Platform.OS === 'web') {
    window.open(url, '_blank');
    return;
  }

  setTimeout(async () => {
    try {
      await Linking.openURL(url);
    } catch (e) {
      console.log(e);
    }
  }, 300);
};

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
    >
      <View style={styles.overlay}>
        <View style={styles.modal}>

          <MaterialCommunityIcons
            name="creation"
            size={64}
            color={Colors.primary}
          />

          <Text style={styles.title}>
            {UPDATE_INFO.title}
          </Text>

          <Text style={styles.subtitle}>
            {UPDATE_INFO.subtitle}
          </Text>

          <View style={styles.separator} />
                    {UPDATE_INFO.changes.map((item, index) => (
            <View
              key={index}
              style={styles.changeRow}
            >
              <MaterialCommunityIcons
                name="check-circle"
                size={22}
                color="#38A169"
              />

              <Text style={styles.changeText}>
                {item}
              </Text>
            </View>
          ))}

          <TouchableOpacity
            style={styles.updateButton}
            onPress={updateApp}
            activeOpacity={0.85}
          >
            <MaterialCommunityIcons
              name="download"
              size={22}
              color="#FFF"
            />

            <Text style={styles.updateText}>
              Actualizar ahora
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.closeButton}
            onPress={closeModal}
            activeOpacity={0.8}
          >
            <Text style={styles.closeText}>
              Más tarde
            </Text>
          </TouchableOpacity>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  modal: {
    width: '100%',
    maxWidth: 430,
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 25,
    alignItems: 'center',
  },

  title: {
    marginTop: 14,
    fontSize: 28,
    fontWeight: '700',
    color: Colors.secondary,
    textAlign: 'center',
  },

  subtitle: {
    marginTop: 8,
    marginBottom: 18,
    fontSize: 18,
    fontWeight: '600',
    color: Colors.primary,
    textAlign: 'center',
  },

  separator: {
    width: '100%',
    height: 1,
    backgroundColor: '#ECECEC',
    marginBottom: 18,
  },

  changeRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },

  changeText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: '#444',
    lineHeight: 24,
  },
    updateButton: {
    width: '100%',
    marginTop: 24,
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 15,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },

  updateText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 10,
  },

  closeButton: {
    marginTop: 15,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },

  closeText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#666666',
  },

});