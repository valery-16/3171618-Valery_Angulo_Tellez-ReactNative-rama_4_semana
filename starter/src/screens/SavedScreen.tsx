// src/screens/SavedScreen.tsx

import React from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  type ListRenderItem,
} from 'react-native';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';
import type { Item } from '../types';

import { useSavedStore } from '../stores/savedStore';

interface SavedItemProps {
  item: Item;
  onRemove: () => void;
}

function SavedItem({ item, onRemove }: SavedItemProps): React.JSX.Element {
  return (
    <View style={styles.card}>
      <View style={styles.thumbnail}>
        <Text style={styles.thumbnailText}>🏕️</Text>
      </View>

      <View style={styles.cardContent}>
        <Text style={styles.cardTitle} numberOfLines={1}>
          {item.name}
        </Text>

        <Text style={styles.cardDescription} numberOfLines={1}>
          📍 {item.location}
        </Text>

        <Text style={styles.price}>
          💙 ${item.price}
        </Text>

        <Text style={styles.category}>
          🌿 {item.category}
        </Text>
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.removeButton,
          pressed && { opacity: 0.6 },
        ]}
        onPress={onRemove}
      >
        <Text style={styles.removeButtonText}>✕</Text>
      </Pressable>
    </View>
  );
}

export function SavedScreen(): React.JSX.Element {

  const items = useSavedStore((state) => state.items);

  const removeItem = useSavedStore((state) => state.removeItem);

  const clearAll = useSavedStore((state) => state.clearAll);

  const renderItem: ListRenderItem<Item> = ({ item }) => (
    <SavedItem
      item={item}
      onRemove={() => removeItem(item.id)}
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => (
          <View style={styles.separator} />
        )}

        ListHeaderComponent={
          items.length > 0 ? (
            <View style={styles.header}>
              <Text style={styles.sectionLabel}>
                🌿 {items.length} guardados
              </Text>

              <Pressable
                onPress={clearAll}
                style={styles.clearButton}
              >
                <Text style={styles.clearButtonText}>
                  Limpiar todo
                </Text>
              </Pressable>
            </View>
          ) : null
        }

        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>🏕️</Text>

            <Text style={styles.emptyTitle}>
              No tienes glampings guardados
            </Text>

            <Text style={styles.emptySubtitle}>
              Guarda tus lugares favoritos para verlos aquí.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B1D13',
  },

  list: {
    padding: SPACING.md,
    paddingBottom: SPACING.xl,
    flexGrow: 1,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },

  sectionLabel: {
    ...TYPOGRAPHY.label,
    color: 'white',
  },

  clearButton: {
    padding: SPACING.xs,
  },

  clearButtonText: {
    color: '#61DAFB',
    fontWeight: 'bold',
  },

  separator: {
    height: SPACING.sm,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#13261B',
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    gap: SPACING.md,
  },

  thumbnail: {
    width: 50,
    height: 50,
    borderRadius: RADIUS.sm,
    backgroundColor: '#1E3A2A',
    alignItems: 'center',
    justifyContent: 'center',
  },

  thumbnailText: {
    fontSize: 24,
  },

  cardContent: {
    flex: 1,
    gap: 4,
  },

  cardTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },

  cardDescription: {
    color: '#ccc',
  },

  price: {
    color: '#61DAFB',
    fontWeight: 'bold',
  },

  category: {
    color: '#9FE870',
  },

  removeButton: {
    width: 32,
    height: 32,
    borderRadius: 20,
    backgroundColor: '#1E3A2A',
    alignItems: 'center',
    justifyContent: 'center',
  },

  removeButtonText: {
    color: '#ff6b6b',
    fontWeight: 'bold',
    fontSize: 18,
  },

  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 100,
    gap: 10,
  },

  emptyIcon: {
    fontSize: 60,
  },

  emptyTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },

  emptySubtitle: {
    color: '#aaa',
    textAlign: 'center',
    paddingHorizontal: 30,
  },
});