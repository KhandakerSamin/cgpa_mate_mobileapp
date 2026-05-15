import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { gradeScale } from '../lib/cgpa';

export default function SemesterCgpaTab({ subjects, onUpdateSubject, onRemoveSubject, theme }) {
  const { colors } = theme;

  const handleIncrementCredit = (id, currentVal) => {
    let num = Number(currentVal) || 0;
    onUpdateSubject(id, { credit: Math.min(6, num + 0.5).toString() });
  };
  
  const handleDecrementCredit = (id, currentVal) => {
    let num = Number(currentVal) || 0;
    onUpdateSubject(id, { credit: Math.max(0, num - 0.5).toString() });
  };

  const getStyles = () => StyleSheet.create({
    container: { flex: 1, padding: 16, backgroundColor: colors.background },
    title: { fontSize: 22, fontWeight: '700', color: colors.textMain, marginBottom: 4 },
    subtitle: { fontSize: 14, color: colors.textSub, marginBottom: 20 },
    card: { backgroundColor: colors.card, padding: 16, borderRadius: 16, marginBottom: 16, borderWidth: 1, borderColor: colors.border },
    label: { fontSize: 12, fontWeight: '600', color: colors.textSub, marginBottom: 6, textTransform: 'uppercase' },
    input: { borderWidth: 1, borderColor: colors.border, borderRadius: 12, padding: 12, fontSize: 16, color: colors.textMain, backgroundColor: colors.background, marginBottom: 12 },
    row: { flexDirection: 'row', gap: 12 },
    flex1: { flex: 1 },
    pickerContainer: { borderWidth: 1, borderColor: colors.border, borderRadius: 12, backgroundColor: colors.background, overflow: 'hidden', height: 50, justifyContent: 'center' },
    picker: { color: colors.textMain, height: 50, width: '100%' },
    creditRow: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: colors.border, borderRadius: 12, backgroundColor: colors.background, overflow: 'hidden' },
    creditInput: { flex: 1, textAlign: 'center', fontSize: 16, color: colors.textMain, paddingVertical: 12 },
    btnIcon: { paddingHorizontal: 12, paddingVertical: 12, backgroundColor: colors.surface },
    btnIconText: { fontSize: 18, color: colors.primary, fontWeight: 'bold' },
    deleteBtn: { marginTop: 8, padding: 12, backgroundColor: 'rgba(239, 68, 68, 0.1)', borderRadius: 12, alignItems: 'center' },
    deleteBtnText: { color: colors.danger, fontWeight: '600' },
    emptyState: { padding: 20, borderWidth: 1, borderColor: colors.border, borderStyle: 'dashed', borderRadius: 16, alignItems: 'center', backgroundColor: colors.surface },
    emptyText: { color: colors.textSub, fontStyle: 'italic' }
  });

  const styles = getStyles();

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Semester CGPA</Text>
      <Text style={styles.subtitle}>Manage your current semester subjects and grades.</Text>

      {subjects.length > 0 ? (
        subjects.map((subject, index) => (
          <View key={subject.id || index} style={styles.card}>
            <Text style={styles.label}>Subject Name</Text>
            <TextInput
              style={styles.input}
              value={subject.name}
              onChangeText={(val) => onUpdateSubject(subject.id, { name: val })}
              placeholderTextColor={colors.textSub}
              placeholder="e.g. Data Structures"
            />
            
            <View style={styles.row}>
              <View style={styles.flex1}>
               <Text style={styles.label}>Credit</Text>
               <View style={styles.creditRow}>
                 <TouchableOpacity style={styles.btnIcon} onPress={() => handleDecrementCredit(subject.id, subject.credit)}>
                   <Text style={styles.btnIconText}>-</Text>
                 </TouchableOpacity>
                 <TextInput
                    style={styles.creditInput}
                    keyboardType="numeric"
                    value={subject.credit?.toString() || ''}
                    onChangeText={(val) => onUpdateSubject(subject.id, { credit: val })}
                 />
                 <TouchableOpacity style={styles.btnIcon} onPress={() => handleIncrementCredit(subject.id, subject.credit)}>
                   <Text style={styles.btnIconText}>+</Text>
                 </TouchableOpacity>
               </View>
              </View>

              <View style={styles.flex1}>
               <Text style={styles.label}>Select Grade</Text>
               <View style={styles.pickerContainer}>
                 <Picker
                   selectedValue={subject.gpa?.toString() || ''}
                   onValueChange={(val) => onUpdateSubject(subject.id, { gpa: val })}
                   style={styles.picker}
                   dropdownIconColor={colors.textMain}
                 >
                   <Picker.Item label="Select..." value="" />
                   {gradeScale.sort((a,b) => b.gpa - a.gpa).map((g) => (
                     <Picker.Item key={g.grade} label={`${g.grade} (${g.gpa.toFixed(2)})`} value={g.gpa.toString()} />
                   ))}
                 </Picker>
               </View>
              </View>
            </View>

            <TouchableOpacity style={styles.deleteBtn} onPress={() => onRemoveSubject(subject.id)}>
              <Text style={styles.deleteBtnText}>✕ Remove Subject</Text>
            </TouchableOpacity>
          </View>
        ))
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>Add some subjects to calculate your CGPA!</Text>
        </View>
      )}
    </ScrollView>
  );
}
