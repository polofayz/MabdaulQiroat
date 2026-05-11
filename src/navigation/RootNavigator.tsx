import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { HomeScreen } from '../screens/HomeScreen';
import { LessonsListScreen } from '../screens/LessonsListScreen';
import { LessonDetailScreen } from '../screens/LessonDetailScreen';
import { FlashcardsScreen } from '../screens/FlashcardsScreen';
import { ExerciseScreen } from '../screens/ExerciseScreen';
import { TestScreen } from '../screens/TestScreen';
import { AlphabetScreen } from '../screens/AlphabetScreen';
import { RandomTestScreen } from '../screens/RandomTestScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { VocabularyTabScreen } from '../screens/VocabularyTabScreen';

import { colors } from '../theme/colors';
import { uz } from '../locales/uz';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeMain" component={HomeScreen} />
      <Stack.Screen name="LessonDetail" component={LessonDetailScreen} />
      <Stack.Screen name="Flashcards" component={FlashcardsScreen} />
      <Stack.Screen name="Exercise" component={ExerciseScreen} />
      <Stack.Screen name="Test" component={TestScreen} />
      <Stack.Screen name="Alphabet" component={AlphabetScreen} />
      <Stack.Screen name="RandomTest" component={RandomTestScreen} />
      <Stack.Screen name="Lessons" component={LessonsListScreen} />
    </Stack.Navigator>
  );
}

function LessonsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="LessonsList" component={LessonsListScreen} />
      <Stack.Screen name="LessonDetail" component={LessonDetailScreen} />
      <Stack.Screen name="Flashcards" component={FlashcardsScreen} />
      <Stack.Screen name="Exercise" component={ExerciseScreen} />
      <Stack.Screen name="Test" component={TestScreen} />
    </Stack.Navigator>
  );
}

function VocabularyStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="VocabularyMain" component={VocabularyTabScreen} />
      <Stack.Screen name="Flashcards" component={FlashcardsScreen} />
    </Stack.Navigator>
  );
}

function PracticeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="PracticeMain" component={RandomTestScreen} />
      <Stack.Screen name="Alphabet" component={AlphabetScreen} />
    </Stack.Navigator>
  );
}

export function RootNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textMuted,
          tabBarStyle: { backgroundColor: colors.card, borderTopColor: colors.border, height: 64, paddingBottom: 8, paddingTop: 8 },
          tabBarLabelStyle: { fontSize: 10, fontWeight: '600' },
          tabBarIcon: ({ color }) => {
            const icon = route.name === 'Home' ? '🏠'
              : route.name === 'LessonsTab' ? '📚'
              : route.name === 'VocabularyTab' ? '🧠'
              : route.name === 'PracticeTab' ? '🎯'
              : '👤';
            return <Text style={{ fontSize: 22, color }}>{icon}</Text>;
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeStack} options={{ title: uz.tabs.home }} />
        <Tab.Screen name="LessonsTab" component={LessonsStack} options={{ title: uz.tabs.lessons }} />
        <Tab.Screen name="VocabularyTab" component={VocabularyStack} options={{ title: "Lug'at" }} />
        <Tab.Screen name="PracticeTab" component={PracticeStack} options={{ title: uz.tabs.practice }} />
        <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: uz.tabs.profile }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
