import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
  StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { KeyboardAvoidingView, Platform } from "react-native";


export default function DompetScreen() {
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);
  const [successVisible, setSuccessVisible] = useState(false);
  const [form, setForm] = useState({ nama: "", nomor: "", nominal: "" });

  const handleKirim = () => {
    if (!form.nama || !form.nomor || !form.nominal) {
      Alert.alert("Eits!", "Lengkapi semua data terlebih dahulu");
      return;
    }
    setModalVisible(false);
    setSuccessVisible(true);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F2F3F5" }}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      {/* ================= HEADER ================= */}
      <View
        style={{
          backgroundColor: "#009CFF",
          paddingTop: 60,
          paddingHorizontal: 20,
          paddingBottom: 28,
          borderBottomLeftRadius: 18,
          borderBottomRightRadius: 18,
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
            <Ionicons name="chevron-back" size={26} color="white" />
          </TouchableOpacity>

          <Text style={{ color: "white", fontSize: 18, fontWeight: "700" }}>
            Dompet
          </Text>

          <TouchableOpacity onPress={() => setModalVisible(true)}>
            <Ionicons name="add-circle" size={28} color="white" />
          </TouchableOpacity>
        </View>

        {/* SALDO */}
        <View style={{ marginTop: 24 }}>
          <Text style={{ color: "rgba(255,255,255,0.85)", fontSize: 13 }}>
            Total Saldo
          </Text>
          <Text
            style={{
              color: "white",
              fontSize: 28,
              fontWeight: "800",
              marginTop: 4,
            }}
          >
            Rp 2.563.000
          </Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ================= SEARCH ================= */}
        <View
          style={{
            backgroundColor: "white",
            margin: 16,
            borderRadius: 14,
            padding: 14,
            flexDirection: "row",
            alignItems: "center",
            elevation: 2,
          }}
        >
          <Ionicons name="search" size={20} color="#9CA3AF" />
          <Text style={{ color: "#9CA3AF", marginLeft: 10 }}>
            Cari fitur Dompet
          </Text>
        </View>

        {/* ================= SMARTPAY ================= */}
        <View
          style={{
            backgroundColor: "#1E5AA8",
            marginHorizontal: 16,
            borderRadius: 22,
            padding: 20,
            height: 170,
            justifyContent: "space-between",
          }}
        >
          <Text style={{ color: "white", fontSize: 22, fontWeight: "800" }}>
            SMARTPAY
          </Text>

          <TouchableOpacity
            style={{
              backgroundColor: "white",
              alignSelf: "center",
              paddingHorizontal: 32,
              paddingVertical: 10,
              borderRadius: 22,
            }}
          >
            <Text style={{ color: "#009CFF", fontWeight: "700" }}>BUKA</Text>
          </TouchableOpacity>
        </View>

        {/* ================= INVESTASI ================= */}
        <View style={{ margin: 16 }}>
          <Text
            style={{
              color: "#6B7280",
              fontSize: 12,
              fontWeight: "700",
              marginBottom: 10,
            }}
          >
            INVESTASI
          </Text>

          <View
            style={{
              backgroundColor: "white",
              borderRadius: 20,
              padding: 18,
              elevation: 2,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: "700" }}>
                Saatnya berinvestasi
              </Text>

              <TouchableOpacity
                style={{
                  borderWidth: 1,
                  borderColor: "#009CFF",
                  paddingHorizontal: 14,
                  paddingVertical: 6,
                  borderRadius: 20,
                }}
              >
                <Text style={{ color: "#009CFF", fontSize: 12 }}>
                  + TAMBAH
                </Text>
              </TouchableOpacity>
            </View>

            <Text
              style={{
                color: "#6B7280",
                fontSize: 13,
                marginTop: 6,
              }}
            >
              Memulai impian dari nominal kecil
            </Text>

            <TouchableOpacity
              style={{
                marginTop: 16,
                backgroundColor: "#F3F4F6",
                alignSelf: "center",
                paddingHorizontal: 30,
                paddingVertical: 10,
                borderRadius: 20,
              }}
            >
              <Text style={{ fontWeight: "600" }}>BUKA</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

     {/* ================= MODAL FORM ================= */}
<Modal visible={modalVisible} animationType="slide" transparent>
  <KeyboardAvoidingView
    style={{ flex: 1 }}
    behavior={Platform.OS === "ios" ? "padding" : "height"}
    keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 0}
  >
    <View
      style={{
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "flex-end",
      }}
    >
      <View
        style={{
          backgroundColor: "white",
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          padding: 24,
        }}
      >
        {/* HEADER MODAL */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "700" }}>
            Detail Transfer
          </Text>
          <TouchableOpacity onPress={() => setModalVisible(false)}>
            <Ionicons name="close" size={24} />
          </TouchableOpacity>
        </View>

        {/* INPUT */}
        <TextInput
          placeholder="Nama Penerima"
          style={{
            borderBottomWidth: 1,
            borderBottomColor: "#E5E7EB",
            paddingVertical: 12,
            fontSize: 16,
            marginBottom: 18,
          }}
          onChangeText={(v) => setForm({ ...form, nama: v })}
        />

        <TextInput
          placeholder="Nomor"
          keyboardType="phone-pad"
          style={{
            borderBottomWidth: 1,
            borderBottomColor: "#E5E7EB",
            paddingVertical: 12,
            fontSize: 16,
            marginBottom: 18,
          }}
          onChangeText={(v) => setForm({ ...form, nomor: v })}
        />

        <TextInput
          placeholder="Nominal"
          keyboardType="number-pad"
          style={{
            borderBottomWidth: 1,
            borderBottomColor: "#E5E7EB",
            paddingVertical: 12,
            fontSize: 16,
            marginBottom: 24,
          }}
          onChangeText={(v) => setForm({ ...form, nominal: v })}
        />

        {/* BUTTON */}
        <TouchableOpacity
          onPress={handleKirim}
          style={{
            backgroundColor: "#009CFF",
            paddingVertical: 16,
            borderRadius: 14,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "white", fontWeight: "700" }}>
            Kirim Sekarang
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  </KeyboardAvoidingView>
</Modal>


      {/* ================= MODAL SUKSES ================= */}
      <Modal visible={successVisible} transparent animationType="fade">
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.6)",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <View
            style={{
              backgroundColor: "white",
              borderRadius: 22,
              padding: 30,
              alignItems: "center",
              width: "85%",
            }}
          >
            <Ionicons
              name="checkmark-circle"
              size={84}
              color="#22C55E"
            />
            <Text
              style={{
                fontSize: 20,
                fontWeight: "700",
                marginTop: 16,
              }}
            >
              Transfer Berhasil!
            </Text>

            <TouchableOpacity
              onPress={() => setSuccessVisible(false)}
              style={{
                marginTop: 26,
                backgroundColor: "#002B49",
                paddingVertical: 14,
                borderRadius: 14,
                width: "100%",
                alignItems: "center",
              }}
            >
              <Text style={{ color: "white", fontWeight: "700" }}>
                Tutup
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}
