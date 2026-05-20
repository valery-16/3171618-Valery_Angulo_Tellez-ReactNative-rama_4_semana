// src/screens/HomeScreen.tsx

import React from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  type ListRenderItem,
} from 'react-native';

import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';

import { ITEMS } from '../data/mockData';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '../theme';

import type { Item } from '../types';
import type { HomeStackParamList } from '../navigation/types';

type HomeScreenNavProp =
  NativeStackNavigationProp<
    HomeStackParamList,
    'HomeList'
  >;

interface ItemCardProps {
  item: Item;
  onPress: () => void;
}

function ItemCard({
  item,
  onPress,
}: ItemCardProps): React.JSX.Element {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
      ]}
      onPress={onPress}
      testID={`item-card-${item.id}`}
    >
      <View style={styles.thumbnail}>
        <Text style={styles.thumbnailText}>
          🌿
        </Text>
      </View>

      <View style={styles.cardContent}>
        <Text
          style={styles.cardTitle}
          numberOfLines={1}
        >
          {item.name}
        </Text>

        <Text
          style={styles.cardDescription}
          numberOfLines={2}
        >
          {item.description}
        </Text>

        <Text style={styles.info}>
          📍 {item.location}
        </Text>

        <Text style={styles.price}>
          💙 ${item.price.toLocaleString()} COP
        </Text>

        <Text style={styles.info}>
          👥 {item.capacity} personas
        </Text>

        <Text style={styles.category}>
          ✨ {item.category}
        </Text>
      </View>

      <Text style={styles.chevron}>
        ›
      </Text>
    </Pressable>
  );
}

export function HomeScreen(): React.JSX.Element {
  const navigation =
    useNavigation<HomeScreenNavProp>();

  const items = ITEMS;

  const renderItem: ListRenderItem<Item> = ({
    item,
  }) => (
    <ItemCard
      item={item}
      onPress={() =>
        navigation.navigate(
          'HomeDetail',
          {
            id: item.id,
            name: item.name,
            location: item.location,
            price: item.price,
            capacity: item.capacity,
            category: item.category,
            description: item.description,
          }
        )
      }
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
          <Text style={styles.header}>
            🌿 Natura Glamping
          </Text>
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No hay glampings disponibles.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1f17',
  },

  list: {
    padding: SPACING.md,
    paddingBottom: SPACING.xl,
  },

  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 20,
    textAlign: 'center',
  },

  separator: {
    height: SPACING.sm,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1b2d24',
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: '#355845',
    gap: SPACING.md,
  },

  cardPressed: {
    opacity: 0.7,
  },

  thumbnail: {
    width: 55,
    height: 55,
    borderRadius: RADIUS.sm,
    backgroundColor: '#284135',
    alignItems: 'center',
    justifyContent: 'center',
  },

  thumbnailText: {
    fontSize: 26,
  },

  cardContent: {
    flex: 1,
    gap: SPACING.xs,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },

  cardDescription: {
    color: '#c7d6ce',
    fontSize: 13,
  },

  info: {
    color: '#d7e6dd',
    fontSize: 13,
  },

  price: {
    color: '#61DAFB',
    fontSize: 15,
    fontWeight: 'bold',
  },

  category: {
    color: '#8ef0b5',
    fontSize: 13,
    fontWeight: '600',
  },

  chevron: {
    fontSize: 28,
    color: '#8ca89a',
  },

  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    color: 'white',
    fontSize: 16,
  },
});