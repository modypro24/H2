import React, { useState, useContext } from 'react';
import { View, Text, Switch, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { useMutation } from 'convex/react';
import { api } from '../convex/_generated/api';
import { spacing, typography, borderRadius, shadows } from '../lib/theme';
import { ThemeContext } from '../App';

export default function SettingsScreen({ navigation }: any) {
  const theme = useContext(ThemeContext);
  const [autoReport, setAutoReport] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [loading, setLoading] = useState(false);

  // Safety check after all hooks
  if (!theme || !theme.colors) {
    return null;
  }

  const colors = theme.colors;

  const handleSaveSettings = () => {
    Alert.alert('نجاح', 'تم حفظ الإعدادات');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { borderBottomColor: colors.border, backgroundColor: colors.surface }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.backButton, { backgroundColor: colors.surfaceLight }]} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Text style={[styles.backButtonText, { color: colors.primary }]}>‹</Text>
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.text }]}>الإعدادات</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>التنبيهات</Text>
          <View style={[styles.card, { backgroundColor: colors.background, borderColor: colors.border }]}>
            <View style={styles.settingRow}>
              <View style={styles.settingContent}>
                <Text style={[styles.settingLabel, { color: colors.text }]}>تفعيل الإشعارات</Text>
              </View>
              <Switch value={notifications} onValueChange={setNotifications} trackColor={{ false: colors.border, true: colors.success + '80' }} thumbColor={notifications ? colors.success : colors.textLight} />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>البلاغات</Text>
          <View style={[styles.card, { backgroundColor: colors.background, borderColor: colors.border }]}>
            <View style={styles.settingRow}>
              <View style={styles.settingContent}>
                <Text style={[styles.settingLabel, { color: colors.text }]}>بلاغات تلقائية</Text>
              </View>
              <Switch value={autoReport} onValueChange={setAutoReport} trackColor={{ false: colors.border, true: colors.primary + '80' }} thumbColor={autoReport ? colors.primary : colors.textLight} />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>حول</Text>
          <View style={[styles.card, { backgroundColor: colors.background, borderColor: colors.border }]}>
            <View style={[styles.aboutRow, { borderBottomColor: colors.border }]}>
              <Text style={[styles.aboutLabel, { color: colors.text }]}>الإصدار</Text>
              <Text style={[styles.aboutValue, { color: colors.textLight }]}>1.0.0</Text>
            </View>
            <View style={[styles.aboutRow, { borderBottomWidth: 0 }]}>
              <Text style={[styles.aboutLabel, { color: colors.text }]}>التطبيق</Text>
              <Text style={[styles.aboutValue, { color: colors.textLight }]}>M</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.actionContainer}>
        <TouchableOpacity style={[styles.saveButton, { backgroundColor: colors.primary }, loading && styles.buttonDisabled]} onPress={handleSaveSettings} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.saveButtonText}>حفظ</Text>}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, paddingVertical: spacing.md, borderBottomWidth: 1 },
  backButton: { width: 44, height: 44, justifyContent: 'center', alignItems: 'center', borderRadius: borderRadius.lg },
  backButtonText: { fontSize: 28, fontWeight: '600' },
  title: { ...typography.h2 },
  content: { flex: 1 },
  contentContainer: { padding: spacing.lg, paddingBottom: spacing.xl },
  section: { marginBottom: spacing.xl },
  sectionTitle: { ...typography.h3, marginBottom: spacing.md },
  card: { borderRadius: borderRadius.lg, borderWidth: 1, overflow: 'hidden', ...shadows.xs },
  settingRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', padding: spacing.lg },
  settingContent: { flex: 1, marginRight: spacing.md },
  settingLabel: { ...typography.h4, marginBottom: spacing.xs },
  aboutRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: spacing.md, paddingHorizontal: spacing.lg, borderBottomWidth: 1 },
  aboutLabel: { ...typography.bodyMedium },
  aboutValue: { ...typography.body },
  actionContainer: { paddingHorizontal: spacing.lg, paddingBottom: spacing.lg, gap: spacing.md },
  saveButton: { borderRadius: borderRadius.lg, paddingVertical: spacing.md, alignItems: 'center', ...shadows.md },
  buttonDisabled: { opacity: 0.6 },
  saveButtonText: { color: '#fff', ...typography.bodyBold },
});