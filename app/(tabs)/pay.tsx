import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  CameraView,
  useCameraPermissions,
  type BarcodeScanningResult,
} from "expo-camera";
import { Ionicons } from "@expo/vector-icons";

export default function Pay() {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView | null>(null);
  const [torch, setTorch] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  useEffect(() => {
    if (!permission) requestPermission();
  }, [permission, requestPermission]);

  const handleBarCodeScanned = ({ data }: BarcodeScanningResult) => {
    setScanned(true);
    setResult(data);
  };

  if (!permission) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#108EE9" />
        <Text style={styles.text}>Requesting camera permission...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Camera permission denied</Text>
        <Text style={styles.sub}>
          Please enable camera access in Settings
        </Text>

        <TouchableOpacity style={styles.scanBtn} onPress={requestPermission}>
          <Text style={{ color: "#108EE9", fontWeight: "700" }}>
            Grant permission
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#000" }}>
      <CameraView
        ref={(ref) => (cameraRef.current = ref)}
        style={{ flex: 1 }}
        facing="back"
        enableTorch={torch}
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
      />

      <View style={styles.overlay}>
        <View style={styles.frame} />

        <View style={styles.bottom}>
          {/* FLASH BUTTON */}
          <TouchableOpacity
            onPress={() => setTorch(!torch)}
            style={styles.flashBtn}
          >
            <Ionicons
              name={torch ? "flash-off" : "flash"}
              size={22}
              color="#fff"
            />
            <Text style={styles.flashText}>
              {torch ? "Flash Off" : "Flash On"}
            </Text>
          </TouchableOpacity>

          {/* SCAN AGAIN */}
          {scanned && (
            <TouchableOpacity
              style={styles.scanBtn}
              onPress={() => {
                setScanned(false);
                setResult(null);
              }}
            >
              <Text style={{ color: "#108EE9", fontWeight: "700" }}>
                Tap to scan again
              </Text>
            </TouchableOpacity>
          )}

          {/* RESULT */}
          {result && <Text style={styles.result}>{result}</Text>}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
    backgroundColor: "#fff",
  },
  text: {
    color: "#111827",
    marginTop: 12,
    fontWeight: "600",
    fontSize: 14,
    textAlign: "center",
  },
  sub: {
    color: "#6B7280",
    marginTop: 6,
    fontSize: 12,
    textAlign: "center",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "space-between",
    paddingVertical: 36,
  },
  frame: {
    marginHorizontal: 40,
    height: 240,
    borderColor: "#108EE9",
    borderWidth: 3,
    borderRadius: 18,
    backgroundColor: "rgba(0,0,0,0.12)",
  },
  bottom: {
    alignItems: "center",
    gap: 12,
  },
  flashBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "rgba(0,0,0,0.55)",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 16,
  },
  flashText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 13,
  },
  scanBtn: {
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
  result: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
    paddingHorizontal: 20,
    textAlign: "center",
  },
});
