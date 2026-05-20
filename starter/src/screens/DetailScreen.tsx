// src/screens/DetailScreen.tsx

import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  useRoute,
  type RouteProp,
} from '@react-navigation/native';

import {
  COLORS,
  RADIUS,
  SPACING,
  TYPOGRAPHY,
} from '../theme';

import type {
  HomeStackParamList,
} from '../navigation/types';

import { useSavedStore } from '../stores/savedStore';

import { ITEMS } from '../data/mockData';

import type { Item } from '../types';

type DetailRouteProp = RouteProp<
  HomeStackParamList,
  'HomeDetail'
>;

export function DetailScreen(): React.JSX.Element {
  const route = useRoute<DetailRouteProp>();

  const {
    id,
    name,
    location,
    price,
    capacity,
    category,
    description,
  } = route.params;

  const item: Item | undefined =
    ITEMS.find((i) => i.id === id);

  const isItemSaved = useSavedStore(
    (state) => state.isItemSaved
  );

  const addItem = useSavedStore(
    (state) => state.addItem
  );

  const removeItem = useSavedStore(
    (state) => state.removeItem
  );

  const isSaved = isItemSaved(id);

  const handleToggleSave = (): void => {
    if (isSaved) {
      removeItem(id);
    } else if (item) {
      addItem(item);
    }
  };

  return (
    <View style={styles.container}>
      {/* ICONO */}
      <View style={styles.hero}>
        <Text style={styles.heroLetter}>
          🌿
        </Text>
      </View>

      {/* INFORMACIÓN */}
      <View style={styles.info}>
        <Text style={styles.title}>
          {name}
        </Text>

        <Text style={styles.id}>
          ID: {id}
        </Text>

        <Text style={styles.description}>
          {description}
        </Text>

        <View style={styles.card}>
          <Text style={styles.label}>
            📍 Ubicación
          </Text>

          <Text style={styles.value}>
            {location}
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>
            💙 Precio
          </Text>

          <Text style={styles.price}>
            ${price.toLocaleString()} COP
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>
            👥 Capacidad
          </Text>

          <Text style={styles.value}>
            {capacity} personas
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>
            ✨ Categoría
          </Text>

          <Text style={styles.category}>
            {category}
          </Text>
        </View>
      </View>

      {/* BOTÓN GUARDAR */}
      <Pressable
        style={({ pressed }) => [
          styles.saveButton,
          isSaved &&
            styles.saveButtonActive,
          pressed &&
            styles.saveButtonPressed,
        ]}
        onPress={handleToggleSave}
        testID="save-button"
      >
        <Text
          style={[
            styles.saveButtonText,
            isSaved &&
              styles.saveButtonTextActive,
          ]}
        >
          {isSaved
            ? '★ Guardado'
            : '☆ Guardar'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1f17',
    padding: SPACING.lg,
    gap: SPACING.lg,
  },

  hero: {
    width: 110,
    height: 110,
    borderRadius: RADIUS.lg,
    backgroundColor: '#1b2d24',
    borderWidth: 1,
    borderColor: '#355845',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },

  heroLetter: {
    fontSize: 50,
  },

  info: {
    gap: SPACING.sm,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
  },

  id: {
    color: '#8ca89a',
    textAlign: 'center',
    marginBottom: 10,
  },

  description: {
    color: '#d7e6dd',
    lineHeight: 24,
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 15,
  },

  card: {
    backgroundColor: '#1b2d24',
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: '#355845',
    marginBottom: 10,
  },

  label: {
    color: '#8ef0b5',
    fontSize: 13,
    marginBottom: 5,
    fontWeight: '600',
  },

  value: {
    color: 'white',
    fontSize: 16,
  },

  price: {
    color: '#61DAFB',
    fontSize: 18,
    fontWeight: 'bold',
  },

  category: {
    color: '#8ef0b5',
    fontSize: 16,
    fontWeight: 'bold',
  },

  saveButton: {
    backgroundColor: '#1b2d24',
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: '#355845',
    paddingVertical: SPACING.md,
    alignItems: 'center',
    marginTop: 'auto',
  },

  saveButtonActive: {
    backgroundColor: '#61DAFB',
    borderColor: '#61DAFB',
  },

  saveButtonPressed: {
    opacity: 0.7,
  },

  saveButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },

  saveButtonTextActive: {
    color: '#0f1f17',
  },
});