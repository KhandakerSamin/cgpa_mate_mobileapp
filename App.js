import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, Modal } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useAsyncStorage } from './src/components/useAsyncStorage';
import SemesterCgpaTab from './src/components/SemesterCgpaTab';
import TotalCgpaTab from './src/components/TotalCgpaTab';
import ResultEstimationTab from './src/components/ResultEstimationTab';
import { calculateWeightedGpa } from './src/lib/cgpa';
import { lightTheme, darkTheme } from './src/lib/theme';

export default function App() {
  const [activeTab, setActiveTab] = useState('estimation');
  const [menuVisible, setMenuVisible] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true); // default to true to match website default
  
  const theme = isDarkMode ? darkTheme : lightTheme;
  const { colors } = theme;

  const [semesterSubjects, setSemesterSubjects, hydratedSem] = useAsyncStorage('cgpaMate_semester_subjects', []);
  const [semesters, setSemesters, hydratedTotal] = useAsyncStorage('cgpaMate_semesters', []);

  // Handlers
  const handleAddSubject = () => setSemesterSubjects([{ id: Date.now().toString(), name: '', credit: '3', gpa: '' }, ...semesterSubjects]);
  const handleUpdateSubject = (id, updates) => setSemesterSubjects(semesterSubjects.map(sub => sub.id === id ? { ...sub, ...updates } : sub));
  const handleRemoveSubject = (id) => setSemesterSubjects(semesterSubjects.filter(sub => sub.id !== id));

  const handleAddSemester = () => setSemesters([{ id: Date.now().toString(), name: '', credits: '', cgpa: '' }, ...semesters]);
  const handleUpdateSemester = (id, updates) => setSemesters(semesters.map(sem => sem.id === id ? { ...sem, ...updates } : sem));
  const handleRemoveSemester = (id) => setSemesters(semesters.filter(sem => sem.id !== id));

  const cgpa = calculateWeightedGpa(semesterSubjects);

  if (!hydratedSem || !hydratedTotal) {
    return <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background}}><Text style={{color: colors.textMain}}>Loading...</Text></View>;
  }

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    navBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 15, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: colors.border },
    header: { fontSize: 24, fontWeight: '800', color: colors.textMain },
    iconBtn: { padding: 4 },
    tabContainer: { flexDirection: 'row', marginHorizontal: 16, marginVertical: 15, backgroundColor: colors.surface, borderRadius: 12, padding: 4, borderWidth: 1, borderColor: colors.border },
    tabActive: { flex: 1, backgroundColor: colors.background, paddingVertical: 10, borderRadius: 8, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 3, elevation: 1 },
    tabInactive: { flex: 1, paddingVertical: 10, alignItems: 'center' },
    tabTextActive: { fontWeight: '700', color: colors.textMain },
    tabTextInactive: { color: colors.textSub, fontWeight: '500' },
    bottomBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, backgroundColor: colors.background, borderTopWidth: 1, borderColor: colors.border },
    addBtn: { backgroundColor: colors.primary, paddingVertical: 12, paddingHorizontal: 20, borderRadius: 12 },
    addBtnText: { color: '#ffffff', fontWeight: 'bold' },
    cgpaText: { fontSize: 20, fontWeight: 'bold', color: colors.textMain },
    menuOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-start', alignItems: 'flex-start' },
    menuDrawer: { width: '70%', height: '100%', backgroundColor: colors.background, padding: 20 },
    menuTitle: { fontSize: 20, fontWeight: 'bold', color: colors.textMain, marginBottom: 30 },
    menuItem: { paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: colors.border },
    menuItemText: { fontSize: 18, color: colors.textMain },
  });

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        
        {/* Navigation Bar */}
        <View style={styles.navBar}>
          <TouchableOpacity onPress={() => setMenuVisible(true)} style={styles.iconBtn}>
            <Ionicons name="menu" size={28} color={colors.textMain} />
          </TouchableOpacity>
          <Text style={styles.header}>CGPA Mate</Text>
          <TouchableOpacity onPress={() => setIsDarkMode(!isDarkMode)} style={styles.iconBtn}>
            <Ionicons name={isDarkMode ? "sunny" : "moon"} size={26} color={colors.textMain} />
          </TouchableOpacity>
        </View>
        
        {/* Modal Side Menu */}
        <Modal visible={menuVisible} transparent={true} animationType="fade" onRequestClose={() => setMenuVisible(false)}>
          <TouchableOpacity style={styles.menuOverlay} activeOpacity={1} onPressOut={() => setMenuVisible(false)}>
            <TouchableOpacity activeOpacity={1} style={styles.menuDrawer}>
              <Text style={styles.menuTitle}>Menu</Text>
              <TouchableOpacity style={styles.menuItem} onPress={() => { setMenuVisible(false); alert("About Page logic here") }}>
                <Text style={styles.menuItemText}>About</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.menuItem} onPress={() => { setMenuVisible(false); alert("Contact Page logic here") }}>
                <Text style={styles.menuItemText}>Contact</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.menuItem} onPress={() => setMenuVisible(false)}>
                <Text style={styles.menuItemText}>Close Menu</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          </TouchableOpacity>
        </Modal>

        {/* Tab Selection */}
        <View style={styles.tabContainer}>
          <TouchableOpacity style={activeTab === 'estimation' ? styles.tabActive : styles.tabInactive} onPress={() => setActiveTab('estimation')}>
            <Text style={activeTab === 'estimation' ? styles.tabTextActive : styles.tabTextInactive}>Estimation</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={activeTab === 'semester' ? styles.tabActive : styles.tabInactive} onPress={() => setActiveTab('semester')}>
            <Text style={activeTab === 'semester' ? styles.tabTextActive : styles.tabTextInactive}>Semester</Text>
          </TouchableOpacity>

          <TouchableOpacity style={activeTab === 'total' ? styles.tabActive : styles.tabInactive} onPress={() => setActiveTab('total')}>
            <Text style={activeTab === 'total' ? styles.tabTextActive : styles.tabTextInactive}>Total</Text>
          </TouchableOpacity>
        </View>

        {/* Dynamic Tab Body */}
        <View style={{ flex: 1 }}>
          {activeTab === 'estimation' && <ResultEstimationTab theme={theme} />}
          {activeTab === 'semester' && <SemesterCgpaTab subjects={semesterSubjects} onUpdateSubject={handleUpdateSubject} onRemoveSubject={handleRemoveSubject} theme={theme} />}
          {activeTab === 'total' && <TotalCgpaTab semesters={semesters} onUpdateSemester={handleUpdateSemester} onRemoveSemester={handleRemoveSemester} theme={theme} />}
        </View>

        {/* Conditional Bottom Bars for Add capabilities */}
        {activeTab === 'semester' && (
          <View style={styles.bottomBar}>
            <TouchableOpacity style={styles.addBtn} onPress={handleAddSubject}>
              <Text style={styles.addBtnText}>+ Add Subject</Text>
            </TouchableOpacity>
            <Text style={styles.cgpaText}>CGPA: {cgpa.toFixed(2)}</Text>
          </View>
        )}

        {activeTab === 'total' && (
          <View style={styles.bottomBar}>
            <TouchableOpacity style={styles.addBtn} onPress={handleAddSemester}>
              <Text style={styles.addBtnText}>+ Add Semester</Text>
            </TouchableOpacity>
          </View>
        )}

        <StatusBar style={isDarkMode ? "light" : "dark"} />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
