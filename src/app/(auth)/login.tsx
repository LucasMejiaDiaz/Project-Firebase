import * as WebBrowser from "expo-web-browser";
import { FirebaseError } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { auth } from "../../../firebaseConfig";

WebBrowser.maybeCompleteAuthSession();

const authErrorMessages: Partial<Record<string, string>> = {
  "auth/email-already-in-use": "This email is already registered. Choose Sign In.",
  "auth/invalid-email": "Enter a valid email address.",
  "auth/invalid-credential": "The email or password is incorrect.",
  "auth/user-not-found": "The email or password is incorrect.",
  "auth/wrong-password": "The email or password is incorrect.",
  "auth/weak-password": "Choose a stronger password.",
  "auth/password-does-not-meet-requirements": "Choose a password that meets the project's password policy.",
  "auth/operation-not-allowed": "Email and password access must be enabled in Firebase Authentication.",
  "auth/network-request-failed": "Check your internet connection and try again.",
  "auth/too-many-requests": "Too many attempts. Wait a moment and try again.",
};

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleEmailAuth = async () => {
    if (loading) return;

    const address = email.trim();
    if (!address || !password) {
      setErrorMessage("Please complete email and password.");
      return;
    }
    if (isRegistering && password.length < 6) {
      setErrorMessage("Use at least 6 characters for your password.");
      return;
    }

    setErrorMessage("");
    setLoading(true);
    try {
      if (isRegistering) {
        await createUserWithEmailAndPassword(auth, address, password);
      } else {
        await signInWithEmailAndPassword(auth, address, password);
      }
    } catch (error) {
      const message = error instanceof FirebaseError
        ? authErrorMessages[error.code] ?? `Authentication failed (${error.code}).`
        : "Authentication failed. Please try again.";
      setErrorMessage(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>INCIDENT VAULT</Text>
      <Text style={styles.sub}>TC2007B Field Inspector Portal</Text>

      <TextInput
        style={styles.input}
        placeholder="Inspector Email"
        placeholderTextColor="#64748b"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        autoComplete="email"
        editable={!loading}
        keyboardType="email-address"
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#64748b"
        value={password}
        onChangeText={setPassword}
        onSubmitEditing={handleEmailAuth}
        autoComplete={isRegistering ? "new-password" : "current-password"}
        editable={!loading}
        secureTextEntry
      />

      {loading ? (
        <ActivityIndicator
          size="large"
          color="#38bdf8"
          style={{ marginVertical: 12 }}
        />
      ) : (
        <Pressable accessibilityRole="button" style={styles.btnPrimary} onPress={handleEmailAuth}>
          <Text style={styles.btnText}>
            {isRegistering ? "Create Email Account" : "Sign In with Email"}
          </Text>
        </Pressable>
      )}

      {errorMessage ? (
        <Text accessibilityRole="alert" style={styles.errorText}>{errorMessage}</Text>
      ) : null}

      <Pressable
        accessibilityRole="button"
        disabled={loading}
        onPress={() => {
          setErrorMessage("");
          setIsRegistering((current) => !current);
        }}
        style={{ marginTop: 16 }}
      >
        <Text style={styles.switchText}>
          {isRegistering
            ? "Already registered? Sign In"
            : "Don't have an account? Register"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0b0f19",
    justifyContent: "center",
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "900",
    color: "#38bdf8",
    textAlign: "center",
  },
  sub: {
    fontSize: 12,
    color: "#64748b",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#1e293b",
    color: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  btnPrimary: {
    backgroundColor: "#2563eb",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  divider: { flexDirection: "row", alignItems: "center", marginVertical: 16 },
  line: { flex: 1, height: 1, backgroundColor: "#334155" },
  dividerText: {
    color: "#64748b",
    marginHorizontal: 10,
    fontSize: 11,
    fontWeight: "bold",
  },
  btnGoogle: {
    backgroundColor: "#ffffff",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  btnDisabled: { opacity: 0.5 },
  btnGoogleText: { color: "#0f172a", fontWeight: "bold", fontSize: 14 },
  btnText: { color: "#fff", fontWeight: "bold" },
  errorText: { color: "#fca5a5", marginTop: 12, textAlign: "center" },
  switchText: { color: "#94a3b8", textAlign: "center", fontSize: 12 },
});
