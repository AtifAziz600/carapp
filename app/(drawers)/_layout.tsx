import React from "react";
import { Drawer } from "expo-router/drawer";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import HeaderSearch from "../component/header"; // Assuming this is your custom header component
import CustomDrawerContent from "../component/CustomDrawerContent";

export default function DrawerLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
      drawerContent={(props) => <CustomDrawerContent {...props} />}
        screenOptions={{
          drawerActiveTintColor: "#8b0000", 
          drawerInactiveTintColor: "#0F172B", 
          drawerStyle: {
            backgroundColor: "#F2F2F7", 
            width: 280, 
          },
          drawerLabelStyle: {
            fontSize: 16, 
            fontWeight: "500", 
          },
        }}
      >
        <Drawer.Screen
          name="(tabs)"
          options={{
            drawerLabel: "Home",
            title: "Car Corporation",
            headerShown: true,
            header: () => <HeaderSearch />,
            drawerIcon: ({ color, size }) => (
              <Ionicons name="home-outline" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="usedCars"
          options={{
            drawerLabel: "Used Cars",
            title: "Used Cars",
            headerShown: true,
            header: () => <HeaderSearch />,
            drawerIcon: ({ color, size }) => (
              <Ionicons name="car-sport-outline" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="newCars"
          options={{
            drawerLabel: "New Cars",
            title: "New Cars",
            headerShown: true,
            header: () => <HeaderSearch />,
            drawerIcon: ({ color, size }) => (
              <Ionicons name="sparkles-outline" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="services"
          options={{
            drawerLabel: "Services",
            title: "Our Services",
            headerShown: true,
            header: () => <HeaderSearch />,
            drawerIcon: ({ color, size }) => (
              <Ionicons name="build-outline" size={size} color={color} />
            ),
          }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}