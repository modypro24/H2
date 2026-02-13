import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useMutation } from 'convex/react';
import { api } from '../convex/_generated/api';
import { spacing, typography, borderRadius, shadows } from '../lib/theme';
import { ThemeContext } from '../App';

const platformInfo: Record<string, any> = {
  facebook: { name: 'Facebook', placeholder: 'اسم المستخدم', icon: '📘' },
  instagram: { name: 'Instagram', placeholder: '@المستخدم', icon: '📸' },
  tiktok: { name: 'TikTok', placeholder: '@المستخدم', icon: '🎵' },
  whatsapp: { name: 'WhatsApp', placeholder: '+966..', icon: '💬' },
};

const reasonPresets = ['محتوى مسيء', 'تنمر', 'احتيال', 'رسائل مزعجة', 'انتحال'];

export default function BlockAccountScreen({ route, navigation }: any) {
  const theme = useContext(ThemeContext);
  const { platform } = route.params;
  const info = platformInfo[platform];

  const [identifier, setIdentifier] = useState('');
  const [reason, setReason] = useState('');
  const [selectedPreset, setSelectedPreset] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const addBlockedAccount = useMutation(api.blocking.addBlockedAccount);

  // Safety check after all hooks
  if (!theme || !theme.colors) {
    return null;
  }

  const colors = theme.colors;

  const handleSubmit = async () => {
    if (!identifier.trim() || !reason.trim()) {
      Alert.alert('خطأ', 'الرجاء ملء جميع الحقول');
      return;
    }

    setLoading(true);
    try {
      await addBlockedAccount({ userId: 'demo' as any, platform: platform as any, accountIdentifier: identifier, reason });
      Alert.alert('نجاح', 'تم الحظر بنجاح', [{ text: 'موافق', onPress: () => navigation.goBack() }]);
    } catch (error) {
      Alert.alert('خطأ', 'فشل الحظر');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.flex}>
        <View style={[styles.header, { borderBottomColor: colors.border, backgroundColor: colors.surface }]}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.backButton, { backgroundColor: colors.surfaceLight }]} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Text style={[styles.backButtonText, { color: colors.primary }]}>‹</Text>
          </TouchableOpacity>
          <Text style={[styles.title, { color: colors.text }]}>{info.name}</Text>
          <View style={{ width: 44 }} />
        </View>

        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>
          <View style={[styles.infoCard, { backgroundColor: colors.surface, borderLeftColor: colors.primary }]}>
            <Text style={styles.infoIcon}>{info.icon}</Text>
            <Text style={[styles.infoText, { color: colors.text }]}>أدخل معرّف الحساب والسبب</Text>
          </View>

          <View style={styles.formSection}>
            <Text style={[styles.label, { color: colors.text }]}>معرّف الحساب</Text>
            <TextInput
              style={[styles.input, { borderColor: colors.border, backgroundColor: colors.background, color: colors.text }]}
              placeholder={info.placeholder}
              value={identifier}
              onChangeText={setIdentifier}
              placeholderTextColor={colors.textLight}
              editable={!loading}
              selectionColor={colors.primary}
            />

            <Text style={[styles.label, { color: colors.text, marginTop: spacing.lg }]}>السبب</Text>
            <View style={styles.presetsContainer}>
              {reasonPresets.map((preset) => (
                <TouchableOpacity
                  key={preset}
                  style={[styles.presetButton, { borderColor: colors.border, backgroundColor: colors.background }, selectedPreset === preset && { borderColor: colors.primary, backgroundColor: colors.primary + '15' }]}
                  onPress={() => {
                    setSelectedPreset(preset);
                    setReason(preset);
                  }}
                  disabled={loading}
                >
                  <Text style={[styles.presetButtonText, { color: selectedPreset === preset ? colors.primary : colors.textSecondary }, selectedPreset === preset && { fontWeight: '600' }]}>
                    {preset}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity
              style={[styles.submitButton, { backgroundColor: colors.primary }, loading && styles.buttonDisabled]}
              onPress={handleSubmit}
              disabled={loading}
            >
              {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.submitButtonText}>حظر وإبلاغ</Text>}
            </TouchableOpacity>

            <TouchableOpacity style={[styles.secondaryButton, { borderColor: colors.border }]} onPress={() => navigation.goBack()} disabled={loading}>
              <Text style={[styles.secondaryButtonText, { color: colors.text }]}>إلغاء</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  flex: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, paddingVertical: spacing.md, borderBottomWidth: 1 },
  backButton: { width: 44, height: 44, justifyContent: 'center', alignItems: 'center', borderRadius: borderRadius.lg },
  backButtonText: { fontSize: 28, fontWeight: '600' },
  title: { ...typography.h2 },
  content: { flex: 1 },
  contentContainer: { padding: spacing.lg },
  infoCard: { borderRadius: borderRadius.lg, padding: spacing.lg, alignItems: 'center', marginBottom: spacing.xl, borderLeftWidth: 4, ...shadows.xs },
  infoIcon: { fontSize: 40, marginBottom: spacing.md },
  infoText: { ...typography.body, textAlign: 'center' },
  formSection: { marginBottom: spacing.xl },
  label: { ...typography.h4, marginBottom: spacing.sm },
  input: { borderWidth: 1, borderRadius: borderRadius.md, paddingHorizontal: spacing.md, paddingVertical: spacing.md, ...typography.body, marginBottom: spacing.lg },
  presetsContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, marginBottom: spacing.lg },
  presetButton: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: borderRadius.full, borderWidth: 1 },
  presetButtonText: { ...typography.small },
  submitButton: { borderRadius: borderRadius.lg, paddingVertical: spacing.md, alignItems: 'center', ...shadows.md, marginBottom: spacing.md },
  secondaryButton: { borderWidth: 1, borderRadius: borderRadius.lg, paddingVertical: spacing.md, alignItems: 'center' },
  buttonDisabled: { opacity: 0.6 },
  submitButtonText: { color: '#fff', ...typography.bodyBold, fontSize: 16 },
  secondaryButtonText: { ...typography.bodyBold },
});