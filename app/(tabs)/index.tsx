import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { CustomButton } from "../../components/CustomButton";
import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secureEntry, setSecureEntry] = useState(true);

  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        {/* logo row */}
        <View style={styles.logoRow}>
          <Image
            source={require("../../assets/images/icon.png")}
            style={styles.logo}
          />
        </View>

        <Text style={styles.greeting}>Welcome to</Text>
        <Text style={styles.brand}>Manexias</Text>

        <TextInput
          placeholder="Enter email"
          placeholderTextColor="#999"
          style={styles.input}
          value={email}
          keyboardType="email-address"
          autoCapitalize="none"
          onChangeText={setEmail}
        />

        <View style={styles.passwordContainer}>
          <TextInput
            placeholder="Enter password"
            placeholderTextColor="#999"
            style={[styles.input, { flex: 1, marginBottom: 0 }]}
            value={password}
            secureTextEntry={secureEntry}
            onChangeText={setPassword}
          />
          <TouchableOpacity
            onPress={() => setSecureEntry(!secureEntry)}
            style={styles.eyeIcon}
          >
            <Ionicons
              name={secureEntry ? "eye-off" : "eye"}
              size={24}
              color="#555"
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={() => {
            /* TODO: implement forgot password */
          }}
        >
          <Text style={styles.forgot}>FORGOT PASSWORD?</Text>
        </TouchableOpacity>

        <CustomButton
          title="Login"
          style={styles.loginButton}
          onPress={() => {
            login();
            router.replace("/dashboard");
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#1E3A8A",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    width: "100%",
    maxWidth: 400,
    backgroundColor: "#0B0F1A",
    borderRadius: 20,
    padding: 24,
  },
  logoRow: {
    flexDirection: "row",
    justifyContent: "flex-start",
    marginBottom: 16,
  },
  logo: {
    width: 40,
    height: 40,
    resizeMode: "contain",
  },
  greeting: {
    color: "#fff",
    fontSize: 18,
    marginBottom: 4,
  },
  brand: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 24,
  },
  input: {
    backgroundColor: "#F3F5F7",
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: "#000",
    marginBottom: 16,
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  eyeIcon: {
    padding: 8,
  },
  forgot: {
    color: "#4EAFFF",
    alignSelf: "flex-end",
    marginBottom: 24,
  },
  loginButton: {
    backgroundColor: "#4EAFFF",
    marginBottom: 16,
  },
});
