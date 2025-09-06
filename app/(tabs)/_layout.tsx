import React from "react";
import { Tabs } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import Entypo from '@expo/vector-icons/Entypo';

const _Layout = () => {
  return (
    <SafeAreaProvider>
      <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#151312', 
        tabBarInactiveTintColor: '#888',
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        headerShown: false,
      }}
    >
      {/* Home Tab */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />

      {/* Storefront Tab */}
      <Tabs.Screen
        name="storefront"
        options={{
          title: 'Storefront',
          tabBarIcon: ({ color, size }) => (
            <Entypo name="shop" size={size} color={color} />
          ),
        }}
      />

      {/* Advertise Tab */}
      <Tabs.Screen
        name="advertise"
        options={{
          title: 'Advertise',
          tabBarIcon: ({ color, size }) => (
            <Entypo name="megaphone" size={size} color={color} />
          ),
        }}
      />

      {/* Orders Tab */}
      <Tabs.Screen
        name="orders"
        options={{
          title: 'Orders',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="receipt-outline" size={size} color={color} />
          ),
        }}
      />

      {/* My Wallet Tab */}
      <Tabs.Screen
        name="wallet"
        options={{
          title: 'My Wallet',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="folder" size={size} color={color} />
          ),
        }}
      />
    </Tabs>

    </SafeAreaProvider>
  );
};

export default _Layout;
