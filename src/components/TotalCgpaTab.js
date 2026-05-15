import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

export default function TotalCgpaTab({ semesters, onUpdateSemester, onRemoveSemester, theme }) {
  const { colors } = theme;

  const totalCredits = semesters.reduce((sum, sem) => sum + (Number(sem.credits) || 0), 0);
  const totalPoints = semesters.reduce((sum, sem) => sum + (Number(sem.credits) || 0) * (Number(sem.cgpa) || 0), 0);
  const overallCgpa = totalCredits > 0 ? (totalPoints / totalCredits) : 0;

  const getStyles = () => StyleSheet.create({
    container: { flex: 1, padding: 16, backgroundColor: colors.background },
    title: { fontSize: 22, fontWeight: '700', color: colors.textMain, marginBottom: 4 },
    subtitle: { fontSize: 14, color: colors.textSub, marginBottom: 20 },
    summaryCard: { backgroundColor: colors.primary, padding: 24, borderRadius: 20, alignItems: 'center', marginBottom: 24 },
    summaryTitle: { color: 'rgba(255,255,255,0.8)', fontSize: 14, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1 },
    summaryValue: { color: '#ffffff', fontSize: 56, fontWeight: '900', marginVertical: 4 },
    summaryCredits: { color: 'rgba(255,255,255,0.9)', fontSize: 14, fontWeight: '500' },
    card: { backgroundColor: colors.card, padding: 16, borderRadius: 16, marginBottom: 16, borderWidth: 1, borderColor: colors.border },
    label: { fontSize: 12, fontWeight: '600', color: colors.textSub, marginBottom: 6, textTransform: 'uppercase' },
    input: { borderWidth: 1, borderColor: colors.border, borderRadius: 12, padding: 12, fontSize: 16, color: colors.textMain, marginBottom: 12, backgroundColor: colors.background },
    row: { flexDirection: 'row', gap: 12 },
    flex1: { flex: 1 },
    deleteBtn: { marginTop: 8, padding: 12, backgroundColor: 'rgba(239, 68, 68, 0.1)', borderWidth: 1, borderColor: 'rgba(239, 68, 68, 0.2)', borderRadius: 12, alignItems: 'center' },
    deleteBtnText: { color: colors.danger, fontWeight: '600' },
    emptyState: { padding: 20, borderWidth: 1, borderColor: colors.border, borderStyle: 'dashed', borderRadius: 16, alignItems: 'center', backgroundColor: colors.surface },
    emptyText: { color: colors.textSub, fontStyle: 'italic' }
  });

  const styles = getStyles();

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Total CGPA</Text>
      <Text style={styles.subtitle}>Manage your semesters to calculate your overall CGPA.</Text>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Overall CGPA</Text>
        <Text style={styles.summaryValue}>{overallCgpa.toFixed(2)}</Text>
        <Text style={styles.summaryCredits}>Total Credits: {totalCredits}</Text>
      </View>

      {semesters.length > 0 ? (
        semesters.map((semester, index) => (
          <View key={semester.id || index} style={styles.card}>
            <Text style={styles.label}>Semester Name</Text>
            <TextInput
              style={styles.input}
              value={semester.name}
              onChangeText={(val) => onUpdateSemester(semester.id, { name: val })}
              placeholderTextColor={colors.textSub}
              placeholder="e.g. Fall 2024"
            />
            
            <View style={styles.row}>
              <View style={styles.flex1}>
               <Text style={styles.label}>Credits</Text>
               <TextInput
                  style={styles.input}
                  keyboardType="numeric"
                  value={semester.credits?.toString() || ''}
                  onChangeText={(val) => onUpdateSemester(semester.id, { credits: val })}
                  placeholderTextColor={colors.textSub}
                  placeholder="e.g. 15"
                />
              </View>
              <View style={styles.flex1}>
               <Text style={styles.label}>CGPA</Text>
               <TextInput
                  style={styles.input}
                  keyboardType="numeric"
                  value={semester.cgpa?.toString() || ''}
                  onChangeText={(val) => onUpdateSemester(semester.id, { cgpa: val })}
                  placeholderTextColor={colors.textSub}
                  placeholder="e.g. 3.75"
                />
              </View>
            </View>

            <TouchableOpacity style={styles.deleteBtn} onPress={() => onRemoveSemester(semester.id)}>
              <Text style={styles.deleteBtnText}>✕ Remove Semester</Text>
            </TouchableOpacity>
          </View>
        ))
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>Add some semesters to calculate overall CGPA!</Text>
        </View>
      )}
    </ScrollView>
  );
}
