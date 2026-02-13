import React, { useContext } from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useQuery } from 'convex/react';
import { api } from '../convex/_generated/api';
import { spacing, typography, borderRadius, shadows } from '../lib/theme';
import { ThemeContext } from '../App';

const platformEmojis: Record<string, string> = { facebook: '📘', instagram: '📸', tiktok: '🎵', whatsapp: '💬' };
const platformColors: Record<string, string> = { facebook: '#1877f2', instagram: '#e4405f', tiktok: '#000', whatsapp: '#25d366' };
const statusLabels: Record<string, string> = { pending: 'قيد الانتظار', reported: 'مُبلّغ', blocked: 'محظور' };

export default function ReportsScreen({ navigation }: any) {
  const theme = useContext(ThemeContext);
  const reports = useQuery(api.blocking.getReports, { userId: 'demo' as any });
  const isLoading = reports === undefined;

  // Safety check after all hooks
  if (!theme || !theme.colors) {
    return null;
  }

  const colors = theme.colors;

  const renderReport = ({ item }: { item: any }) => (
    <TouchableOpacity style={[styles.reportCard, { backgroundColor: colors.background, borderColor: colors.border }]} activeOpacity={0.7}>
      <View style={[styles.platformBadge, { backgroundColor: platformColors[item.platform] }]}>
        <Text style={styles.platformBadgeText}>{platformEmojis[item.platform]}</Text>
      </View>
      <View style={styles.cardContent}>
        <Text style={[styles.accountName, { color: colors.text }]}>{item.platform.toUpperCase()}</Text>
        <Text style={[styles.reason, { color: colors.textLight }]}>{item.reason}</Text>
        <Text style={[styles.date, { color: colors.textLight }]}>{new Date(item.reportedAt).toLocaleDateString('ar-EG')}</Text>
      </View>
      <View style={[styles.statusBadge, { borderColor: colors.success }]}>
        <Text style={[styles.statusText, { color: colors.success }]}>{statusLabels[item.status] || 'مرسل'}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { borderBottomColor: colors.border, backgroundColor: colors.surface }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.backButton, { backgroundColor: colors.surfaceLight }]} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
          <Text style={[styles.backButtonText, { color: colors.primary }]}>‹</Text>
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.text }]}>البلاغات</Text>
        <View style={{ width: 44 }} />
      </View>

      {isLoading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : !reports || reports.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>📋</Text>
          <Text style={[styles.emptyText, { color: colors.text }]}>لا توجد بلاغات</Text>
          <TouchableOpacity style={[styles.emptyButton, { backgroundColor: colors.primary }]} onPress={() => navigation.navigate('Home')}>
            <Text style={styles.emptyButtonText}>العودة</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList data={reports} renderItem={renderReport} keyExtractor={(item: any) => item._id} contentContainerStyle={styles.listContent} showsVerticalScrollIndicator={false} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, paddingVertical: spacing.md, borderBottomWidth: 1 },
  backButton: { width: 44, height: 44, justifyContent: 'center', alignItems: 'center', borderRadius: borderRadius.lg },
  backButtonText: { fontSize: 28, fontWeight: '600' },
  title: { ...typography.h2 },
  listContent: { padding: spacing.lg },
  reportCard: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: borderRadius.lg, padding: spacing.lg, marginBottom: spacing.lg, ...shadows.xs },
  platformBadge: { width: 50, height: 50, borderRadius: borderRadius.lg, justifyContent: 'center', alignItems: 'center', marginRight: spacing.md },
  platformBadgeText: { fontSize: 20 },
  cardContent: { flex: 1 },
  accountName: { ...typography.h4, marginBottom: spacing.xs },
  reason: { ...typography.small, marginBottom: spacing.xs },
  date: { ...typography.xs },
  statusBadge: { borderWidth: 1, borderRadius: borderRadius.lg, paddingHorizontal: spacing.sm, paddingVertical: spacing.xs },
  statusText: { ...typography.xsMedium, fontWeight: '600' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: spacing.lg },
  emptyIcon: { fontSize: 60, marginBottom: spacing.lg },
  emptyText: { ...typography.h2, marginBottom: spacing.lg, textAlign: 'center' },
  emptyButton: { paddingHorizontal: spacing.xl, paddingVertical: spacing.md, borderRadius: borderRadius.lg, ...shadows.md },
  emptyButtonText: { color: '#fff', ...typography.bodyBold },
});