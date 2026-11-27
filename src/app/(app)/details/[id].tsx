import { router, useLocalSearchParams } from "expo-router";
import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

import type { Incident } from "@/services/incidentService";
import { db } from "../../../../firebaseConfig";

export default function IncidentDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const incidentId = typeof id === "string" && id && !id.includes("/") ? id : undefined;
  const [result, setResult] = useState<{
    id: string;
    incident: Incident | null;
    errorMessage?: string;
  }>();
  const loading = incidentId !== undefined && result?.id !== incidentId;
  const incident = result?.id === incidentId ? result?.incident : null;

  useEffect(() => {
    if (!incidentId) return;
    let active = true;

    const fetchIncident = async () => {
      try {
        const docRef = doc(db, "incidents", incidentId);
        const docSnap = await getDoc(docRef);
        if (!active) return;

        const incident = docSnap.exists()
          ? { ...(docSnap.data() as Omit<Incident, "id">), id: docSnap.id }
          : null;
        setResult({ id: incidentId, incident });
      } catch {
        if (active) {
          setResult({
            id: incidentId,
            incident: null,
            errorMessage: "Couldn't load the incident.",
          });
        }
      }
    };

    void fetchIncident();
    return () => {
      active = false;
    };
  }, [incidentId]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#38bdf8" />
      </View>
    );
  }

  if (!incident) {
    const message = incidentId
      ? result?.errorMessage ?? "Incident Document Not Found."
      : "Invalid incident ID.";

    return (
      <View style={styles.center}>
        <Text accessibilityRole="alert" style={styles.errorText}>{message}</Text>
        <Pressable accessibilityRole="button" style={styles.backBtn} onPress={() => router.dismissTo("/(app)")}>
          <Text style={styles.btnText}>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.badge}>{incident.severity}</Text>
      <Text style={styles.title}>{incident.title}</Text>
      <Text style={styles.meta}>Category: {incident.category}</Text>
      <Text style={styles.meta}>Location: {incident.location}</Text>

      <View style={styles.box}>
        <Text style={styles.boxLabel}>Audit Findings:</Text>
        <Text style={styles.boxText}>{incident.description}</Text>
      </View>

      <Text style={styles.meta}>Reporter UID: {incident.inspectorId}</Text>
      <Text style={styles.meta}>Reporter Email: {incident.inspectorEmail}</Text>

      <Pressable accessibilityRole="button" style={styles.backBtn} onPress={() => router.dismissTo("/(app)")}>
        <Text style={styles.btnText}>Back to Feed</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0b0f19",
    padding: 16,
    paddingTop: 50,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0b0f19",
  },
  title: { fontSize: 22, fontWeight: "bold", color: "#38bdf8", marginTop: 4 },
  badge: { color: "#4ade80", fontSize: 13, fontWeight: "bold" },
  box: {
    backgroundColor: "#1e293b",
    padding: 16,
    borderRadius: 10,
    marginTop: 16,
  },
  boxLabel: { color: "#64748b", fontSize: 12, fontWeight: "bold" },
  boxText: { color: "#f8fafc", fontSize: 14, marginTop: 4 },
  meta: { color: "#94a3b8", fontSize: 12, marginTop: 8 },
  errorText: { color: "#ef4444" },
  backBtn: {
    backgroundColor: "#2563eb",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 24,
  },
  btnText: { color: "#fff", fontWeight: "bold" },
});
