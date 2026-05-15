import React, { useState, useMemo } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import Slider from '@react-native-community/slider';
import { gradeFromScore } from '../lib/cgpa';

const MAX = { assignment: 5, presentation: 8, attendance: 7, quiz: 15, mid: 25, final: 40 };

export default function ResultEstimationTab({ theme }) {
  const { colors } = theme;

  const [form, setForm] = useState({
    credit: '3',
    assignment: 0,
    presentation: 0,
    attendanceMode: 'percent', // 'percent' | 'marks'
    attendancePercent: 0,
    attendanceMarks: 0,
    quizMode: 'average', // 'average' | 'breakdown'
    quizAverage: 0,
    quizCount: 3,
    quizScores: [0, 0, 0, 0],
    mid: 0,
    final: 0
  });

  const updateForm = (field, value) => setForm(prev => ({ ...prev, [field]: value }));
  const updateQuizScore = (index, value) => {
    const newScores = [...form.quizScores];
    newScores[index] = value;
    updateForm('quizScores', newScores);
  };

  const calculateTotal = () => {
    let attendance = form.attendanceMode === 'percent' 
      ? (Math.min(form.attendancePercent, 100) / 100) * MAX.attendance
      : Math.min(form.attendanceMarks, MAX.attendance);

    let quizValue = 0;
    if (form.quizMode === 'average') {
      quizValue = Math.min(form.quizAverage, MAX.quiz);
    } else {
      let n = Math.min(Math.max(form.quizCount, 3), 4);
      let vals = form.quizScores.slice(0, n).map(s => Math.min(s, MAX.quiz));
      if (n === 4) {
        let sorted = [...vals].sort((a, b) => b - a).slice(0, 3);
        quizValue = sorted.reduce((t, s) => t + s, 0) / 3;
      } else {
        quizValue = vals.length > 0 ? vals.reduce((t, s) => t + s, 0) / vals.length : 0;
      }
    }

    return (
      Math.min(form.assignment, MAX.assignment) +
      Math.min(form.presentation, MAX.presentation) +
      attendance +
      quizValue +
      Math.min(form.mid, MAX.mid) +
      Math.min(form.final, MAX.final)
    );
  };

  const total = calculateTotal();
  const grade = gradeFromScore(total);

  const getStyles = () => StyleSheet.create({
    container: { flex: 1, padding: 16, backgroundColor: colors.background },
    title: { fontSize: 22, fontWeight: '700', color: colors.textMain, marginBottom: 4 },
    subtitle: { fontSize: 14, color: colors.textSub, marginBottom: 20 },
    summaryCard: { backgroundColor: colors.card, borderRadius: 20, padding: 24, marginBottom: 24, borderWidth: 1, borderColor: colors.border },
    summaryRow: { flexDirection: 'row', justifyContent: 'space-evenly', alignItems: 'center' },
    summaryItem: { alignItems: 'center', flex: 1 },
    summaryDivider: { width: 1, height: 50, backgroundColor: colors.border },
    summaryLabel: { fontSize: 12, textTransform: 'uppercase', color: colors.textSub, fontWeight: '700', letterSpacing: 1 },
    summaryValue: { fontSize: 36, fontWeight: '900', color: colors.textMain, marginTop: 8 },
    summaryGradeText: { fontSize: 32, fontWeight: '900', color: colors.primary, marginTop: 4 },
    summaryGradeGpa: { fontSize: 14, fontWeight: '600', color: colors.primary },
    inputGroup: { backgroundColor: colors.card, padding: 16, borderRadius: 16, marginBottom: 16, borderWidth: 1, borderColor: colors.border },
    inputHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6, alignItems: 'center' },
    inputLabel: { fontSize: 14, fontWeight: '600', color: colors.textSub },
    inputMax: { fontSize: 14, fontWeight: '900', color: colors.textMain },
    toggleGroup: { flexDirection: 'row', marginBottom: 12, backgroundColor: colors.surface, borderRadius: 8, padding: 4 },
    toggleBtn: { flex: 1, paddingVertical: 8, alignItems: 'center', borderRadius: 6 },
    toggleBtnActive: { backgroundColor: colors.primary },
    toggleTextActive: { color: '#ffffff', fontWeight: 'bold' },
    toggleText: { color: colors.textSub, fontWeight: '600' }
  });

  const styles = getStyles();

  const MarkSlider = ({ label, value, max, onChange }) => (
    <View style={styles.inputGroup}>
      <View style={styles.inputHeader}>
        <Text style={styles.inputLabel}>{label}</Text>
        <Text style={styles.inputMax}>{value.toFixed(1)} / {max}</Text>
      </View>
      <Slider
        style={{ width: '100%', height: 40 }}
        minimumValue={0}
        maximumValue={max}
        step={0.5}
        value={value}
        onValueChange={onChange}
        minimumTrackTintColor={colors.primary}
        maximumTrackTintColor={colors.border}
        thumbTintColor={colors.primary}
      />
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Result Estimation</Text>
      <Text style={styles.subtitle}>Estimate your final grade based on marks.</Text>

      <View style={styles.summaryCard}>
        <View style={styles.summaryRow}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>Total Marks</Text>
            <Text style={styles.summaryValue}>{total.toFixed(1)}</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
             <Text style={styles.summaryLabel}>Grade</Text>
             <Text style={styles.summaryGradeText}>{grade.grade}</Text>
             <Text style={styles.summaryGradeGpa}>({grade.gpa.toFixed(2)})</Text>
          </View>
        </View>
      </View>

      <MarkSlider label="Assignment" value={form.assignment} max={MAX.assignment} onChange={(val) => updateForm('assignment', val)} />
      <MarkSlider label="Presentation" value={form.presentation} max={MAX.presentation} onChange={(val) => updateForm('presentation', val)} />
      
      <View style={styles.inputGroup}>
        <Text style={[styles.inputLabel, {marginBottom: 10}]}>Attendance Mode</Text>
        <View style={styles.toggleGroup}>
          <TouchableOpacity style={[styles.toggleBtn, form.attendanceMode === 'percent' && styles.toggleBtnActive]} onPress={() => updateForm('attendanceMode', 'percent')}>
            <Text style={form.attendanceMode === 'percent' ? styles.toggleTextActive : styles.toggleText}>Percentage</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.toggleBtn, form.attendanceMode === 'marks' && styles.toggleBtnActive]} onPress={() => updateForm('attendanceMode', 'marks')}>
            <Text style={form.attendanceMode === 'marks' ? styles.toggleTextActive : styles.toggleText}>Marks</Text>
          </TouchableOpacity>
        </View>
        {form.attendanceMode === 'percent' ? (
           <MarkSlider label="Attendance (%)" value={form.attendancePercent} max={100} onChange={val => updateForm('attendancePercent', val)} />
        ) : (
           <MarkSlider label="Attendance (Marks)" value={form.attendanceMarks} max={MAX.attendance} onChange={val => updateForm('attendanceMarks', val)} />
        )}
      </View>

      <View style={styles.inputGroup}>
        <Text style={[styles.inputLabel, {marginBottom: 10}]}>Quiz Calculation Mode</Text>
        <View style={styles.toggleGroup}>
          <TouchableOpacity style={[styles.toggleBtn, form.quizMode === 'average' && styles.toggleBtnActive]} onPress={() => updateForm('quizMode', 'average')}>
            <Text style={form.quizMode === 'average' ? styles.toggleTextActive : styles.toggleText}>Direct Average</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.toggleBtn, form.quizMode === 'breakdown' && styles.toggleBtnActive]} onPress={() => updateForm('quizMode', 'breakdown')}>
            <Text style={form.quizMode === 'breakdown' ? styles.toggleTextActive : styles.toggleText}>By Marks</Text>
          </TouchableOpacity>
        </View>

        {form.quizMode === 'average' ? (
           <MarkSlider label="Quiz Avg directly" value={form.quizAverage} max={MAX.quiz} onChange={val => updateForm('quizAverage', val)} />
        ) : (
          <View>
             <View style={styles.toggleGroup}>
               <TouchableOpacity style={[styles.toggleBtn, form.quizCount === 3 && styles.toggleBtnActive]} onPress={() => updateForm('quizCount', 3)}>
                 <Text style={form.quizCount === 3 ? styles.toggleTextActive : styles.toggleText}>Avg of 3</Text>
               </TouchableOpacity>
               <TouchableOpacity style={[styles.toggleBtn, form.quizCount === 4 && styles.toggleBtnActive]} onPress={() => updateForm('quizCount', 4)}>
                 <Text style={form.quizCount === 4 ? styles.toggleTextActive : styles.toggleText}>Best 3 of 4</Text>
               </TouchableOpacity>
             </View>
             {[...Array(form.quizCount)].map((_, i) => (
                <MarkSlider key={i} label={`Quiz ${i+1}`} value={form.quizScores[i]} max={MAX.quiz} onChange={val => updateQuizScore(i, val)} />
             ))}
          </View>
        )}
      </View>

      <MarkSlider label="Midterm" value={form.mid} max={MAX.mid} onChange={(val) => updateForm('mid', val)} />
      <MarkSlider label="Final" value={form.final} max={MAX.final} onChange={(val) => updateForm('final', val)} />

      <View style={{height: 40}} /> 
    </ScrollView>
  );
}