import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function HomeScreen() {
  const [saldoVisible, setSaldoVisible] = useState(true);

  return (
    <View style={{ flex: 1, backgroundColor: "#F2F3F5" }}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ================= HEADER SALDO ================= */}
        <View
          style={{
            backgroundColor: "#009CFF",
            paddingTop: 60,
            paddingHorizontal: 20,
            paddingBottom: 25,
            borderBottomLeftRadius: 10,
            borderBottomRightRadius: 10,
          }}
        >
          {/* SALDO */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Image
                source={require("@/assets/images/dana.png")}
                style={{ width: 26, height: 26 }}
              />

              <View
                style={{
                  flexDirection: "row",
                  alignItems: "baseline",
                  marginLeft: 6,
                }}
              >
                <Text style={{ fontSize: 14, color: "white" }}>Rp</Text>
                <Text
                  style={{
                    fontSize: 20,
                    color: "white",
                    fontWeight: "600",
                    marginLeft: 4,
                  }}
                >
                  {saldoVisible ? "2.563.000" : "•••••"}
                </Text>
              </View>

              <TouchableOpacity
                onPress={() => setSaldoVisible(!saldoVisible)}
                style={{ marginLeft: 10 }}
              >
                <Ionicons
                  name={saldoVisible ? "eye-outline" : "eye-off-outline"}
                  size={20}
                  color="white"
                />
              </TouchableOpacity>
            </View>

            <Ionicons name="mail-outline" size={26} color="white" />
          </View>

          {/* MENU ATAS */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-around",
              marginTop: 26,
            }}
          >
            {[
              { icon: "qr-code-outline", label: "Pindai" },
              { icon: "add-circle-outline", label: "Isi Saldo" },
              { icon: "paper-plane-outline", label: "Kirim" },
              { icon: "download-outline", label: "Minta" },
            ].map((item, i) => (
              <TouchableOpacity key={i} style={{ alignItems: "center" }}>
                <View
                  style={{
                    width: 52,
                    height: 52,
                    backgroundColor: "rgba(255,255,255,0.25)",
                    borderRadius: 16,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Ionicons name={item.icon as any} size={26} color="white" />
                </View>
                <Text
                  style={{
                    marginTop: 6,
                    color: "white",
                    fontSize: 13,
                    fontWeight: "500",
                  }}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* ================= PROMO + GRID ================= */}
        <View
          style={{
            backgroundColor: "white",
            marginHorizontal: 16,
            marginTop: -18,
            borderRadius: 20,
            padding: 18,
            elevation: 6,
          }}
        >
          {/* PROMO */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 18,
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
                paddingHorizontal: 18,
                paddingVertical: 8,
                borderRadius: 10,
              }}
            >
              <Text style={{ color: "white", fontWeight: "bold", fontSize: 10 }}>
                AMBIL
              </Text>
            </TouchableOpacity>
          </View>

          {/* GRID MENU */}
          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              justifyContent: "space-between",
            }}
          >
            {[
              { icon: "flash-outline", label: "Listrik", color: "#F59E0B" },
              { icon: "logo-google-playstore", label: "Google\nPlay", color: "#34A853" },
              { icon: "gift-outline", label: "A+\nRewards", color: "#3B82F6" },
              { icon: "game-controller-outline", label: "Mini\nGames", color: "#F97316" },
              { icon: "card-outline", label: "Uang\nElektronik", color: "#8B5CF6" },
              { icon: "pricetag-outline", label: "DANA Deals", color: "#F43F5E" },
              { icon: "phone-portrait-outline", label: "Pulsa &\nData", color: "#0EA5E9" },
              { icon: "grid-outline", label: "Lihat\nSemua", color: "#6B7280" },
            ].map((item, i) => (
              <TouchableOpacity
                key={i}
                style={{
                  width: "23%",
                  alignItems: "center",
                  marginTop: i > 3 ? 18 : 0,
                }}
              >
                <Ionicons name={item.icon as any} size={34} color={item.color} />
                <Text
                  style={{
                    fontSize: 12,
                    marginTop: 6,
                    textAlign: "center",
                  }}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={{ height: 40 }} />
     


        {/* FEED SECTION */}
        <View
          style={{
            marginHorizontal: 20,
            
            backgroundColor: "white",
            borderRadius: 15,
            padding: 15,
            shadowColor: "#000",
            shadowOpacity: 0.05,
            shadowRadius: 5,
            elevation: 3,
          }}
        >
          {/* HEADER FEED */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            {/* Text kiri */}
            <View>
              <Text style={{ fontSize: 14, fontWeight: "bold" }}>Feed</Text>
              <Text style={{ fontSize: 11, color: "gray", marginTop: 3 }}>
                Cari tahu kabar terbaru teman-temanmu!
              </Text>
            </View>

            {/* Button kanan */}
            <TouchableOpacity
              style={{
                borderWidth: 1,
                borderColor: "#009CFF",
                paddingHorizontal: 16,
                paddingVertical: 6,
                borderRadius: 8,
              }}
            >
              <Text
                style={{ color: "#009CFF", fontWeight: "bold", fontSize: 10 }}
              >
                TELUSURI
              </Text>
            </TouchableOpacity>
          </View>

          {/* GARIS PEMBATAS */}
          <View
            style={{
              height: 1,
              backgroundColor: "#eee",
              marginVertical: 12,
            }}
          />

          {/* NOTIF BAWAH */}
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            {/* Avatar */}
            <View
              style={{
                width: 35,
                height: 35,
                borderRadius: 20,
                backgroundColor: "#f2f2f2",
                justifyContent: "center",
                alignItems: "center",
                marginRight: 10,
              }}
            >
              <Ionicons name="person-circle-outline" size={30} color="#999" />
            </View>

            {/* Text */}
            <Text style={{ fontSize: 12, color: "#333" }}>
              Teman Kamu berhasil mendapatkan{" "}
              <Text style={{ color: "#F59E0B", fontWeight: "bold" }}>
                DANA Kaget
              </Text>
            </Text>
          </View>
        </View>

        {/* Banner */}
       <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 16 }} >
         <View style={{ flexDirection: "row", gap: 16, paddingHorizontal: 16, }} >
           <Image source={require("@/assets/images/banner 1.png")} style={{ width: 344, height: 150, borderRadius: 16 }} />
            <Image source={require("@/assets/images/banner 2.png")} style={{ width: 344, height: 150, borderRadius: 16 }} />
             <Image source={require("@/assets/images/banner 3.png")} style={{ width: 344, height: 150, borderRadius: 16 }} /> 
             </View> 
             </ScrollView>
             

              {/* ========== CARD PROTECTION + SEARCH ========== */}
<View
  style={{
    backgroundColor: "white",
    marginHorizontal: 20,
    marginTop: 25,
    borderRadius: 15,
    paddingVertical: 12,
    paddingHorizontal: 14,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 4,
  }}
>
  {/* 8 Aktivitas Terlindungi */}
  <View
    style={{
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingVertical: 8,
      borderBottomWidth: 1,
      borderBottomColor: "#eee",
    }}
  >
    <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
      <Ionicons name="shield-checkmark" size={18} color="#009CFF" />
      <Text style={{ fontSize: 14, fontWeight: "600", color: "#333" }}>
        8 aktivitas terlindungi!
      </Text>
    </View>
    <Ionicons name="chevron-forward" size={18} color="#999" />
  </View>

  {/* Search Bar */}
  <View
    style={{
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: "#F3F5F7",
      borderRadius: 10,
      paddingHorizontal: 12,
      paddingVertical: 8,
      marginTop: 10,
    }}
  >
    <Ionicons name="search-outline" size={18} color="#999" />
    <Text
      style={{
        marginLeft: 8,
        color: "#999",
        fontSize: 13,
      }}
    >
      Ada DM katanya dari DANA?
    </Text>
  </View>

  {/* DANA Protection */}
  <View
    style={{
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginTop: 12,
      backgroundColor: "#fff",
      padding: 10,
      borderRadius: 12,
    }}
  >
    <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
      <Ionicons name="lock-closed-outline" size={20} color="#009CFF" />
      <Text style={{ fontSize: 12, fontWeight: "bold", color: "#009CFF" }}>
        DANA PROTECTION
      </Text>
    </View>

    <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
      <View
        style={{
          backgroundColor: "#E0F2FE",
          paddingHorizontal: 10,
          paddingVertical: 4,
          borderRadius: 20,
        }}
      >
        <Text
          style={{
            color: "#009CFF",
            fontWeight: "bold",
            fontSize: 12,
          }}
        >
          60%
        </Text>
      </View>

      <TouchableOpacity
        style={{
          backgroundColor: "#009CFF",
          paddingHorizontal: 12,
          paddingVertical: 6,
          borderRadius: 8,
        }}
      >
        <Text style={{ color: "white", fontSize: 10, fontWeight: "bold" }}>
          AMANKAN
        </Text>
      </TouchableOpacity>
    </View>
  </View>
</View>

        {/* DANA DEALS */}
        <View
          style={{
            marginHorizontal: 20,
            marginTop: 15,
            backgroundColor: "white",
            borderRadius: 15,
            padding: 15,
            shadowColor: "#000",
            shadowOpacity: 0.05,
            shadowRadius: 5,
            elevation: 3,
          }}
        >
          {/* Header */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <View>
              <Text style={{ fontSize: 16, fontWeight: "bold" }}>
                DANA Deals
              </Text>
              <Text style={{ fontSize: 12, color: "gray", marginTop: 3 }}>
                Penawaran voucher terbaik!
              </Text>
            </View>

            <TouchableOpacity
              style={{
                borderWidth: 1,
                borderColor: "#009CFF",
                paddingHorizontal: 16,
                paddingVertical: 6,
                borderRadius: 8,
              }}
            >
              <Text
                style={{ color: "#009CFF", fontWeight: "bold", fontSize: 12 }}
              >
                TELUSURI
              </Text>
            </TouchableOpacity>
          </View>

          {/* Voucher Row */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 15,
            }}
          >
            {/* Voucher 1 */}
            <View
              style={{
                width: "30%",
                backgroundColor: "#FF5A5A",
                borderRadius: 12,
                padding: 10,
              }}
            >
              <Text style={{ color: "white", fontWeight: "bold" }}>Pulsa</Text>
              <Text style={{ color: "white", fontSize: 12 }}>s/d</Text>
              <Text
                style={{ color: "white", fontSize: 20, fontWeight: "bold" }}
              >
                87%
              </Text>
            </View>

            {/* Voucher 2 */}
            <View
              style={{
                width: "30%",
                backgroundColor: "#009CFF",
                borderRadius: 12,
                padding: 10,
              }}
            >
              <Text style={{ color: "white", fontWeight: "bold" }}>
                Makanan
              </Text>
              <Text style={{ color: "white", fontSize: 12 }}>s/d</Text>
              <Text
                style={{ color: "white", fontSize: 20, fontWeight: "bold" }}
              >
                66%
              </Text>
            </View>

            {/* Voucher 3 */}
            <View
              style={{
                width: "30%",
                backgroundColor: "#16A34A",
                borderRadius: 12,
                padding: 10,
              }}
            >
              <Text style={{ color: "white", fontWeight: "bold" }}>
                Belanja
              </Text>
              <Text style={{ color: "white", fontSize: 12 }}>s/d</Text>
              <Text
                style={{ color: "white", fontSize: 20, fontWeight: "bold" }}
              >
                50%
              </Text>
            </View>
          </View>
        </View>
        
        {/* TERBARU UNTUKMU */}
        <View
          style={{
            marginHorizontal: 20,
            marginTop: 15,
            backgroundColor: "white",
            borderRadius: 15,
            padding: 15,
            shadowColor: "#000",
            shadowOpacity: 0.05,
            shadowRadius: 5,
            elevation: 3,
          }}
        >
          {/* Header */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <View>
              <Text style={{ fontSize: 16, fontWeight: "bold" }}>
                Terbaru Untukmu
              </Text>
              <Text style={{ fontSize: 12, color: "gray", marginTop: 3 }}>
                Kabar terbaik minggu ini!
              </Text>
            </View>

            <TouchableOpacity
              style={{
                borderWidth: 1,
                borderColor: "#009CFF",
                paddingHorizontal: 16,
                paddingVertical: 6,
                borderRadius: 8,
              }}
            >
              <Text
                style={{ color: "#009CFF", fontWeight: "bold", fontSize: 12 }}
              >
                LIHAT SEMUA
              </Text>
            </TouchableOpacity>
          </View>

          {/* List Items */}
          <View style={{ marginTop: 15 }}>
            {/* Item 1 */}
            <View style={{ flexDirection: "row", marginBottom: 15 }}>
              <Ionicons
                name="shield-checkmark-outline"
                size={30}
                color="#009CFF"
              />

              <View style={{ marginLeft: 10 }}>
                <Text style={{ fontWeight: "bold", fontSize: 13 }}>
                  Jaminan 100% Uang Kembali
                </Text>
                <Text style={{ fontSize: 12, color: "gray" }}>
                  #AmanDariBadman
                </Text>
              </View>
            </View>

            {/* Item 2 */}
            <View style={{ flexDirection: "row", marginBottom: 15 }}>
              <Ionicons name="heart-outline" size={30} color="#F43F5E" />

              <View style={{ marginLeft: 10 }}>
                <Text style={{ fontWeight: "bold", fontSize: 13 }}>
                  Posko Bantuan Keliling
                </Text>
                <Text style={{ fontSize: 12, color: "gray" }}>
                  Nikmatin layanan prioritas buatmu
                </Text>
              </View>
            </View>

            {/* Item 3 */}
            <View style={{ flexDirection: "row" }}>
              <Ionicons
                name="game-controller-outline"
                size={30}
                color="#16A34A"
              />

              <View style={{ marginLeft: 10 }}>
                <Text style={{ fontWeight: "bold", fontSize: 13 }}>
                  Main Game Ocean Buddy
                </Text>
                <Text style={{ fontSize: 12, color: "gray" }}>
                  Bantu Lindungi Hiu Paus Yuk!
                </Text>
              </View>
            </View>
          </View>
        </View>
     
      </ScrollView>
    </View>
  );
}