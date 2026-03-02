import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function AktivitasScreen() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, backgroundColor: "#F2F3F5" }}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      {/* ================= HEADER (NEMPEL) ================= */}
      <View
        style={{
          backgroundColor: "#009CFF",
          paddingTop: 60,
          paddingHorizontal: 20,
          paddingBottom: 18,
         
        }}
      >
        {/* TOP BAR */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={22} color="white" />
          </TouchableOpacity>

          <Text style={{ color: "white", fontSize: 18, fontWeight: "700" }}>
            Aktivitas
          </Text>

          <Ionicons name="download-outline" size={22} color="white" />
        </View>

        {/* SEARCH */}
        <View
          style={{
            backgroundColor: "white",
            borderRadius: 14,
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 14,
            marginTop: 16,
          }}
        >
          <Ionicons name="search-outline" size={18} color="#999" />
          <TextInput
            placeholder="Cari transaksi"
            placeholderTextColor="#999"
            style={{
              flex: 1,
              paddingVertical: 10,
              fontSize: 14,
              marginHorizontal: 8,
            }}
          />
          <Ionicons name="options-outline" size={20} color="#009CFF" />
        </View>
      </View>

      {/* ================= CONTENT ================= */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* BULAN INI */}
        <SectionHeader title="Bulan Ini" total="-Rp2" />

        <TransactionItem
          title="DANA Kaget"
          subtitle="Sisa waktu: 23 jam 26 menit"
          amount="-Rp2"
          rightText="Cek Detail"
          iconBg="#009CFF"
          icon={<Ionicons name="mail" size={18} color="white" />}
        />

        {/* JANUARI */}
        <SectionHeader title="Januari 2026" total="-Rp257.987" />

        <TransactionItem
          title="Kirim ke e-Wallet"
          subtitle="27 Jan 2026 • 19:24"
          amount="-Rp43.999"
          iconBg="#2ECC71"
          icon={<Ionicons name="wallet" size={18} color="white" />}
        />

        <TransactionItem
          title="Isi Saldo"
          subtitle="27 Jan 2026 • 19:22"
          amount="Rp45.000"
          iconBg="#009CFF"
          icon={<Ionicons name="add" size={20} color="white" />}
        />

        <TransactionItem
          title="GRAB TRANSPORT"
          subtitle="23 Jan 2026 • 13:34"
          amount="-Rp7.000"
          iconBorder
          iconText="QRIS"
        />

        <TransactionItem
          title="Data Tri 10GB"
          subtitle="22 Jan 2026 • 18:27"
          amount="-Rp34.990"
          status="Gagal"
          iconBg="#E5E7EB"
          iconText="Rp"
          iconTextColor="#999"
        />

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

/* ================= COMPONENT ================= */

function SectionHeader({ title, total }: any) {
  return (
    <View
      style={{
        paddingHorizontal: 20,
        paddingVertical: 14,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <Text style={{ fontSize: 16, fontWeight: "700" }}>{title}</Text>
      <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
        <Text style={{ color: "#009CFF", fontWeight: "700" }}>{total}</Text>
        <Ionicons name="chevron-forward" size={16} color="#009CFF" />
      </View>
    </View>
  );
}

function TransactionItem({
  title,
  subtitle,
  amount,
  icon,
  iconBg,
  iconBorder,
  iconText,
  iconTextColor = "white",
  rightText,
  status,
}: any) {
  return (
    <View
      style={{
        backgroundColor: "white",
        padding: 14,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottomWidth: 1,
        borderBottomColor: "#eee",
      }}
    >
      <View style={{ flexDirection: "row", gap: 12, flex: 1 }}>
        <View
          style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            backgroundColor: iconBg || "white",
            borderWidth: iconBorder ? 1 : 0,
            borderColor: "#ddd",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {icon ? (
            icon
          ) : (
            <Text style={{ fontWeight: "700", color: iconTextColor }}>
              {iconText}
            </Text>
          )}
        </View>

        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: 15, fontWeight: "600" }}>{title}</Text>
          <Text style={{ fontSize: 12, color: "#777", marginTop: 2 }}>
            {subtitle}
          </Text>
        </View>
      </View>

      <View style={{ alignItems: "flex-end" }}>
        <Text
          style={{
            fontSize: 15,
            fontWeight: "700",
            color: amount.startsWith("-") ? "#111" : "#009CFF",
          }}
        >
          {amount}
        </Text>

        {rightText && (
          <Text style={{ color: "#009CFF", fontSize: 12 }}>{rightText}</Text>
        )}

        {status && (
          <Text style={{ color: "red", fontSize: 12 }}>{status}</Text>
        )}
      </View>
    </View>
  );
}
