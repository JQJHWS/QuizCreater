import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';
import HomeScreen from '../screens/HomeScreen';
import EnglishScreen from '../screens/EnglishScreen';
import MajorScreen from '../screens/MajorScreen';
import IntroductionScreen from '../screens/IntroductionScreen';
import TipsScreen from '../screens/TipsScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          switch (route.name) {
            case 'Home':
              iconName = focused ? 'home' : 'home-outline';
              break;
            case 'English':
              iconName = focused ? 'language' : 'language-outline';
              break;
            case 'Major':
              iconName = focused ? 'book' : 'book-outline';
              break;
            case 'Introduction':
              iconName = focused ? 'person' : 'person-outline';
              break;
            case 'Tips':
              iconName = focused ? 'bulb' : 'bulb-outline';
              break;
            case 'Settings':
              iconName = focused ? 'settings' : 'settings-outline';
              break;
            default:
              iconName = 'ellipse';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textLight,
        tabBarStyle: {
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
          borderTopWidth: 1,
          borderTopColor: COLORS.border,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarLabel: '首页' }} />
      <Tab.Screen name="English" component={EnglishScreen} options={{ tabBarLabel: '英语' }} />
      <Tab.Screen name="Major" component={MajorScreen} options={{ tabBarLabel: '专业课' }} />
      <Tab.Screen name="Introduction" component={IntroductionScreen} options={{ tabBarLabel: '自我介绍' }} />
      <Tab.Screen name="Tips" component={TipsScreen} options={{ tabBarLabel: '技巧' }} />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ tabBarLabel: '设置' }} />
    </Tab.Navigator>
  );
}
