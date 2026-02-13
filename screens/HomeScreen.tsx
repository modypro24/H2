import React, { useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Platform,
} from 'react-native';
import { useQuery } from 'convex/react';
import { api } from '../convex/_generated/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors, spacing, typography, borderRadius, shadows } from '../lib/theme';
import { ThemeContext } from '../App';

export default function HomeScreen({ navigation }: any) {
  const theme = useContext(ThemeContext);

  // Safety check for theme context
  if (!theme || !theme.colors) {
    return null;
  }

  const currentColors = theme.colors;

  const handleLogout = async () => {
    await AsyncStorage.removeItem('userId');
    navigation.replace('Login');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: currentColors.background }]}>
      {/* Header with Theme Toggle */}
      <View style={[styles.header, { backgroundColor: currentColors.surface, borderBottomColor: currentColors.border }]}>
        <Text style={[styles.title, { color: currentColors.text }]}>M</Text>
        <TouchableOpacity
          style={[styles.themeButton, { backgroundColor: currentColors.primary + '15' }]}
          onPress={theme.toggleTheme}
        >
          <Text style={styles.themeIcon}>{theme.isDark ? '☀️' : '🌙'}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={[styles.statCard, { backgroundColor: currentColors.surface }]}>
            <Text style={[styles.statNumber, { color: currentColors.primary }]}>5</Text>
            <Text style={[styles.statLabel, { color: currentColors.textLight }]}>حسابات محظورة</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: currentColors.surface }]}>
            <Text style={[styles.statNumber, { color: currentColors.success }]}>12</Text>
            <Text style={[styles.statLabel, { color: currentColors.textLight }]}>بلاغات مرسلة</Text>
          </View>
        </View>

        {/* Actions */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: currentColors.primary }]}
            onPress={() => navigation.navigate('BlockAccount')}
          >
            <Text style={styles.actionIcon}>🚫</Text>
            <Text style={styles.actionText}>حظر حساب جديد</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: currentColors.secondary }]}
            onPress={() => navigation.navigate('Reports')}
          >
            <Text style={styles.actionIcon}>📋</Text>
            <Text style={styles.actionText}>عرض البلاغات</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: currentColors.info }]}
            onPress={() => navigation.navigate('Settings')}
          >
            <Text style={styles.actionIcon}>⚙️</Text>
            <Text style={styles.actionText}>الإعدادات</Text>
          </TouchableOpacity>
        </View>

        {/* Logout Button */}
        <TouchableOpacity
          style={[styles.logoutButton, { backgroundColor: currentColors.error + '15', borderColor: currentColors.error }]}
          onPress={handleLogout}
        >
          <Text style={[styles.logoutText, { color: currentColors.error }]}>تسجيل الخروج</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
  },
  themeButton: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  themeIcon: {
    fontSize: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    gap: spacing.md,
  },
  statCard: {
    flex: 1,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    ...shadows.sm,
  },
  statNumber: {
    ...typography.h2,
    marginBottom: spacing.xs,
  },
  statLabel: {
    ...typography.small,
  },
  actionsContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
    gap: spacing.md,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.lg,
    gap: spacing.md,
    ...shadows.md,
  },
  actionIcon: {
    fontSize: 24,
  },
  actionText: {
    color: '#fff',
    ...typography.bodyBold,
  },
  logoutButton: {
    marginHorizontal: spacing.lg,
    marginVertical: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.lg,
    borderWidth: 1.5,
    alignItems: 'center',
  },
  logoutText: {
    ...typography.bodyBold,
  },
});