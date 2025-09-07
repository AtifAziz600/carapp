import { Tabs } from "expo-router";
import { FontAwesome } from "@expo/vector-icons";
import { Animated, View, Text } from "react-native";
import { BlurView } from "expo-blur";
import React, { useRef, useEffect } from "react";

function AnimatedIcon({ name, color, focused }: { name: React.ComponentProps<typeof FontAwesome>['name']; color: string; focused: boolean }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: focused ? 1.25 : 1, 
      useNativeDriver: true,
      friction: 4,
    }).start();
  }, [focused]);

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <FontAwesome name={name} size={22} color={color} />
    </Animated.View>
  );
}

export default function TabLayout() {

  const tabBarStyle = {
    position: 'absolute',      
    bottom: 20,         
    left: 20,          
    right: 20,               
    height: 64,                   
    borderTopWidth: 0,       
    backgroundColor: '#101828', 
    elevation: 0,           
    shadowOpacity: 0.1,    
    shadowRadius: 20,          
    shadowOffset: { width: 0, height: 0 },
  };

  const tabBarLabelStyle = {
    fontSize: 11,          
    fontWeight: '600',       
    marginBottom: -4,        
    marginTop: -4,            
  };


  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#FFFFFF",
        tabBarInactiveTintColor: "rgba(255, 255, 255, 0.4)",
        tabBarStyle: tabBarStyle,
        tabBarLabelStyle: tabBarLabelStyle,
        tabBarBackground: () => (
          <BlurView
            tint="dark" 
            intensity={80}
            style={{
              flex: 1,
              overflow: 'hidden', 
            }}
          />
        ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          headerShown: false,
          tabBarIcon: ({ color, focused }) => (
            <AnimatedIcon name="home" color={color} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="bookings"
        options={{
          title: "Bookings",
          headerShown: false,
          tabBarIcon: ({ color, focused }) => (
            <AnimatedIcon name="car" color={color} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          title: "Chat",
          headerShown: false,
          tabBarIcon: ({ color, focused }) => (
            <AnimatedIcon name="comment" color={color} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          headerShown: false,
          tabBarIcon: ({ color, focused }) => (
            <AnimatedIcon name="user" color={color} focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}
