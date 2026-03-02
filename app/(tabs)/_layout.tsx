import React from "react";
import { Tabs } from "expo-router";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: "#108EE9",
        tabBarInactiveTintColor: "#111",
      }}
    >
      {/* ===== BERANDA ===== */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Beranda",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={22} color={color} />
          ),
        }}
      />

      {/* ===== AKTIVITAS ===== */}
      <Tabs.Screen
        name="activity"
        options={{
          title: "Aktivitas",
          tabBarIcon: ({ color }) => (
            <Ionicons name="receipt-outline" size={22} color={color} />
          ),
        }}
      />

      {/* ===== PAY (TENGAH) ===== */}
      <Tabs.Screen
        name="pay"
        options={{
          title: "",
          tabBarIcon: ({ focused }) => (
            <View
              style={{
                width: 64,
                height: 64,
                borderRadius: 32,
                backgroundColor: "#108EE9",
                justifyContent: "center",
                alignItems: "center",
                marginBottom: 30, // bikin naik ke atas
                shadowColor: "#000",
                shadowOpacity: 0.2,
                shadowRadius: 6,
                elevation: 6,
              }}
            >
              <Ionicons name="qr-code-outline" size={28} color="white" />
              <Text
                style={{
                  color: "white",
                  fontSize: 10,
                  marginTop: 2,
                  fontWeight: "600",
                }}
              >
                PAY
              </Text>
            </View>
          ),
        }}
      />

      {/* ===== DOMPET ===== */}
      <Tabs.Screen
        name="wallet"
        options={{
          title: "Dompet",
          tabBarIcon: ({ color }) => (
            <Ionicons name="wallet-outline" size={22} color={color} />
          ),
        }}
      />

      {/* ===== SAYA ===== */}
      <Tabs.Screen
        name="profile"
        options={{
          title: "Saya",
          tabBarIcon: ({ color }) => (
            <Ionicons name="person-outline" size={22} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
