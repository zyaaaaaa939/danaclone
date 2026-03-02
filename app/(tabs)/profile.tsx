import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ProfileScreen() {
  const [accountType, setAccountType] = useState<"personal" | "business">(
    "personal"
  );

  return (
    <View style={{ flex: 1, backgroundColor: "#F2F3F5" }}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ===== HEADER BIRU ===== */}
        <View
          style={{
            backgroundColor: "#009CFF",
            paddingTop: 60,
            paddingHorizontal: 20,
            paddingBottom: 24,
            borderBottomLeftRadius: 20,
            borderBottomRightRadius: 20,
          }}
        >
          {/* SWITCH */}
          <View style={{ alignItems: "center", marginBottom: 22 }}>
            <View
              style={{
                flexDirection: "row",
                backgroundColor: "rgba(255,255,255,0.25)",
                borderRadius: 22,
                padding: 3,
              }}
            >
              {["personal", "business"].map((type) => (
                <TouchableOpacity
                  key={type}
                  onPress={() => setAccountType(type as any)}
                  style={{
                    paddingHorizontal: 20,
                    paddingVertical: 7,
                    borderRadius: 18,
                    backgroundColor:
                      accountType === type ? "#fff" : "transparent",
                  }}
                >
                  <Text
                    style={{
                      fontSize: 13,
                      fontWeight: "600",
                      color:
                        accountType === type ? "#009CFF" : "#fff",
                    }}
                  >
                    {type === "personal" ? "Personal" : "Bisnis"}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* PROFILE */}
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Ionicons name="person-circle-outline" size={76} color="white" />

            <View style={{ marginLeft: 14, flex: 1 }}>
              <Text style={{ color: "white", fontSize: 20, fontWeight: "700" }}>
                User
              </Text>
              <Text
                style={{
                  color: "rgba(255,255,255,0.85)",
                  fontSize: 14,
                  marginTop: 2,
                }}
              >
                08••••••••60
              </Text>

              <View style={{ flexDirection: "row", marginTop: 12, gap: 10 }}>
                <Badge icon="qr-code" text="QR Saya" />
                <Badge icon="alert-circle" text="Xtra Protection" />
              </View>
            </View>
          </View>
        </View>

        {/* ===== CARD ===== */}
        <View
          style={{
            backgroundColor: "white",
            margin: 16,
            borderRadius: 16,
            padding: 14,
          }}
        >
          {/* PROMO */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 18,
              borderBottomWidth: 1,
              borderBottomColor: "#eee",
              paddingBottom: 12,
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
              <Image
                source={require("@/assets/images/lazada.jpeg")}
                style={{ width: 38, height: 38, borderRadius: 10 }}
              />
              <View>
                <Text style={{ fontSize: 15, fontWeight: "bold" }}>
                  Diskon Rp50Rb
                </Text>
                <Text style={{ fontSize: 10, color: "#F59E0B" }}>
                  Yuk Belanja di Lazada
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={{
                backgroundColor: "#009CFF",
                paddingHorizontal: 20,
                paddingVertical: 10,
                borderRadius: 10,
              }}
            >
              <Text style={{ color: "white", fontWeight: "bold", fontSize: 10 }}>
                AMBIL
              </Text>
            </TouchableOpacity>
          </View>

          {/* ===== MENU 1 ===== */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginBottom: 16,
            }}
          >
            <MenuImageItem
              image={require("@/assets/images/Dana-logo biru.png")}
              title="Balance"
              subtitle="Rp2.563.000"
            />
            <MenuImageItem
              image={require("@/assets/images/051c8a34cf3aae300bad3568248a666c6ce6585b.png")}
              title="DANA Cicil"
            />
            <MenuImageItem
              image={require("@/assets/images/WhatsApp_Image_2026-02-03_at_10.58.06-removebg-preview.png")}
              title="Dana+"
              subtitle="Untung Lebih!"
            />
          </View>

          {/* ===== MENU 2 ===== */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              paddingBottom: 16,
              borderBottomWidth: 1,
              borderBottomColor: "#eee",
            }}
          >
            <MenuImageItem
              image={require("@/assets/images/8aea0c8a80ee22724d96719046f0439632b03d79.png")}
              title="DANA Goals"
              subtitle="Buat Impian!"
            />
            <MenuImageItem
              image={require("@/assets/images/family--v1.jpg")}
              title="Family Account"
              subtitle="Rp 0"
            />
            <MenuImageItem
              image={require("@/assets/images/9b0338c4d1ec299e39d7377fb0dcbcb0c00052e9.png")}
              title="eMAS"
              subtitle="Mulai Invest Yuk"
            />
          </View>

          {/* STAT */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-around",
              marginTop: 14,
              alignItems: "center",
            }}
          >
            <StatItem icon="arrow-down" color="green" label="Uang Masuk" value="Rp0" />
            <View style={{ width: 1, height: 40, backgroundColor: "#eee" }} />
            <StatItem icon="arrow-up" color="orange" label="Uang Keluar" value="Rp2" />
          </View>
        </View>

        {/* LIST */}
        <View
          style={{
            backgroundColor: "white",
            margin: 16,
            borderRadius: 16,
          }}
        >
          <ListItem icon="receipt" title="My Bills" />
          <ListItem icon="pricetag" title="Voucher Promo" />
          <ListItem4 icon="settings" title="Pengaturan" />
          <ListItem3 icon="information-circle" title="Info Umum" />
          <ListItem icon="call-outline" title="Diana is here to help!" />
          <ListItem2 icon="log-out" title="Keluar" />
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

/* ===== KOMPONEN ===== */

function MenuImageItem({
  image,
  title,
  subtitle,
}: {
  image: any;
  title: string;
  subtitle?: string;
}) {
  return (
    <View style={{ width: "30%", alignItems: "center" }}>
      <Image source={image} style={{ width: 32, height: 32, resizeMode: "contain" }} />
      <Text style={{ fontSize: 12, marginTop: 6, fontWeight: "600", textAlign: "center" }}>
        {title}
      </Text>
      {subtitle && (
        <Text style={{ fontSize: 11, color: "#009CFF", textAlign: "center" }}>
          {subtitle}
        </Text>
      )}
    </View>
  );
}

function ListItem({ icon, title }: { icon: any; title: string }) {
  return (
    <TouchableOpacity
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#eee",
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
        <Ionicons name={icon} size={22} color="#F59E0B" />
        <Text style={{ fontSize: 14, fontWeight: "600" }}>{title}</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color="#999" />
    </TouchableOpacity>
  );
}

function ListItem2({ icon, title }: { icon: any; title: string }) {
  return (
    <TouchableOpacity
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#eee",
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
        <Ionicons name={icon} size={22} color="#f01515" />
        <Text style={{ fontSize: 14, fontWeight: "600" }}>{title}</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color="#999" />
    </TouchableOpacity>
  );
}

function ListItem3({ icon, title }: { icon: any; title: string }) {
  return (
    <TouchableOpacity
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#eee",
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
        <Ionicons name={icon} size={22} color="#28e72e" />
        <Text style={{ fontSize: 14, fontWeight: "600" }}>{title}</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color="#999" />
    </TouchableOpacity>
  );
}

function ListItem4({ icon, title }: { icon: any; title: string }) {
  return (
    <TouchableOpacity
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#eee",
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
        <Ionicons name={icon} size={22} color="#1d72c2" />
        <Text style={{ fontSize: 14, fontWeight: "600" }}>{title}</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color="#999" />
    </TouchableOpacity>
  );
}

function Badge({ icon, text }: { icon: any; text: string }) {
  return (
    <View
      style={{
        flexDirection: "row",
        backgroundColor: "#007ACC",
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        alignItems: "center",
        gap: 6,
      }}
    >
      <Ionicons name={icon} size={16} color="white" />
      <Text style={{ color: "white", fontSize: 12 }}>{text}</Text>
    </View>
  );
}

function StatItem({
  icon,
  color,
  label,
  value,
}: {
  icon: any;
  color: string;
  label: string;
  value: string;
}) {
  return (
    <View style={{ alignItems: "center" }}>
      <Ionicons name={icon} size={18} color={color} />
      <Text>{label}</Text>
      <Text style={{ fontWeight: "bold", marginTop: 4 }}>{value}</Text>
    </View>
  );
}
