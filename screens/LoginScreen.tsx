import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useMutation } from 'convex/react';
import { api } from '../convex/_generated/api';
import { colors, spacing, typography, borderRadius, shadows } from '../lib/theme';
import { ThemeContext } from '../App';

export default function LoginScreen({ navigation }: any) {
  const theme = useContext(ThemeContext);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const loginWithEmail = useMutation(api.users.loginWithEmail);
  const signUpWithEmail = useMutation(api.users.signUpWithEmail);

  // Safety check after all hooks
  if (!theme || !theme.colors) {
    return null;
  }

  const currentColors = theme.colors;

  const validateEmail = (text: string) => {
    const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
    return emailRegex.test(text);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!email.trim()) {
      newErrors.email = 'البريد الإلكتروني مطلوب';
    } else if (!validateEmail(email)) {
      newErrors.email = 'البريد الإلكتروني غير صحيح';
    }

    if (!password.trim()) {
      newErrors.password = 'كلمة المرور مطلوبة';
    } else if (isSignUp && password.length < 6) {
      newErrors.password = 'يجب أن تكون كلمة المرور 6 أحرف على الأقل';
    }

    if (isSignUp && !name.trim()) {
      newErrors.name = 'الاسم مطلوب';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleEmailAuth = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      if (isSignUp) {
        const result = await signUpWithEmail({
          email,
          password,
          name,
        });

        if (result.success && result.userId) {
          await AsyncStorage.setItem('userId', result.userId);
          navigation.replace('Home');
        } else {
          setErrors({ submit: result.error || 'فشل إنشاء الحساب' });
        }
      } else {
        const result = await loginWithEmail({ email, password });

        if (result.success && result.userId) {
          await AsyncStorage.setItem('userId', result.userId);
          navigation.replace('Home');
        } else {
          setErrors({ submit: result.error || 'فشل تسجيل الدخول' });
        }
      }
    } catch (error) {
      console.error('Auth error:', error);
      setErrors({ submit: 'خطأ في الاتصال بالخادم' });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      // تم التسجيل بنجاح (محاكاة)
      const demoUserId = 'demo_user_' + Date.now();
      await AsyncStorage.setItem('userId', demoUserId);
      navigation.replace('Home');
    } catch (error) {
      console.error('Google auth error:', error);
      setErrors({ submit: 'فشل تسجيل الدخول عبر Google' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: currentColors.background }]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={[styles.logoContainer, { backgroundColor: currentColors.primary + '15' }]}>
              <Text style={[styles.logo, { color: currentColors.primary }]}>M</Text>
            </View>
            <Text style={[styles.title, { color: currentColors.text }]}>
              {isSignUp ? 'إنشاء حساب' : 'تسجيل الدخول'}
            </Text>
            <Text style={[styles.subtitle, { color: currentColors.textLight }]}>
              {isSignUp
                ? 'انضم إلى M واحظر الحسابات المزعجة'
                : 'مرحباً بعودتك إلى M'}
            </Text>
          </View>

          {/* Error Message */}
          {errors.submit && (
            <View style={[styles.errorBox, { backgroundColor: currentColors.errorLight, borderColor: currentColors.error }]}>
              <Text style={[styles.errorText, { color: currentColors.error }]}>⚠️ {errors.submit}</Text>
            </View>
          )}

          {/* Form */}
          <View style={styles.form}>
            {/* Name Input (Sign Up Only) */}
            {isSignUp && (
              <View style={styles.formGroup}>
                <Text style={[styles.label, { color: currentColors.text }]}>الاسم</Text>
                <View style={[styles.inputContainer, { borderColor: currentColors.border, backgroundColor: currentColors.surface }, errors.name && { borderColor: currentColors.error }]}>
                  <TextInput
                    style={[styles.input, { color: currentColors.text }]}
                    placeholder="أدخل اسمك"
                    value={name}
                    onChangeText={(text: string) => {
                      setName(text);
                      if (errors.name) setErrors({ ...errors, name: '' });
                    }}
                    autoCapitalize="words"
                    editable={!loading}
                    selectionColor={currentColors.primary}
                    placeholderTextColor={currentColors.textLight}
                  />
                </View>
                {errors.name && (
                  <Text style={[styles.fieldError, { color: currentColors.error }]}>{errors.name}</Text>
                )}
              </View>
            )}

            {/* Email Input */}
            <View style={styles.formGroup}>
              <Text style={[styles.label, { color: currentColors.text }]}>البريد الإلكتروني</Text>
              <View style={[styles.inputContainer, { borderColor: currentColors.border, backgroundColor: currentColors.surface }, errors.email && { borderColor: currentColors.error }]}>
                <TextInput
                  style={[styles.input, { color: currentColors.text }]}
                  placeholder="your@email.com"
                  value={email}
                  onChangeText={(text: string) => {
                    setEmail(text);
                    if (errors.email) setErrors({ ...errors, email: '' });
                  }}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  editable={!loading}
                  selectionColor={currentColors.primary}
                  placeholderTextColor={currentColors.textLight}
                />
              </View>
              {errors.email && (
                <Text style={[styles.fieldError, { color: currentColors.error }]}>{errors.email}</Text>
              )}
            </View>

            {/* Password Input */}
            <View style={styles.formGroup}>
              <Text style={[styles.label, { color: currentColors.text }]}>كلمة المرور</Text>
              <View style={[styles.inputContainer, { borderColor: currentColors.border, backgroundColor: currentColors.surface }, errors.password && { borderColor: currentColors.error }]}>
                <TextInput
                  style={[styles.input, { color: currentColors.text }]}
                  placeholder="••••••••"
                  value={password}
                  onChangeText={(text: string) => {
                    setPassword(text);
                    if (errors.password) setErrors({ ...errors, password: '' });
                  }}
                  secureTextEntry={!showPassword}
                  editable={!loading}
                  selectionColor={currentColors.primary}
                  placeholderTextColor={currentColors.textLight}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <Text style={styles.passwordToggle}>{showPassword ? '👁️' : '👁️‍🗨️'}</Text>
                </TouchableOpacity>
              </View>
              {errors.password && (
                <Text style={[styles.fieldError, { color: currentColors.error }]}>{errors.password}</Text>
              )}
            </View>

            {/* Submit Button */}
            <TouchableOpacity
              style={[styles.button, { backgroundColor: currentColors.primary }, loading && styles.buttonDisabled]}
              onPress={handleEmailAuth}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.buttonText}>
                  {isSignUp ? 'إنشاء حساب' : 'دخول'}
                </Text>
              )}
            </TouchableOpacity>
          </View>

          {/* Divider */}
          <View style={styles.divider}>
            <View style={[styles.dividerLine, { backgroundColor: currentColors.border }]} />
            <Text style={[styles.dividerText, { color: currentColors.textLight }]}>أو</Text>
            <View style={[styles.dividerLine, { backgroundColor: currentColors.border }]} />
          </View>

          {/* Social Login */}
          <TouchableOpacity
            style={[styles.socialButton, { backgroundColor: currentColors.surface, borderColor: currentColors.border }, loading && styles.buttonDisabled]}
            onPress={handleGoogleLogin}
            disabled={loading}
          >
            <Text style={styles.googleIcon}>🔍</Text>
            <Text style={[styles.socialButtonText, { color: currentColors.text }]}>
              {isSignUp ? 'إنشاء حساب عبر Google' : 'دخول عبر Google'}
            </Text>
          </TouchableOpacity>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: currentColors.textLight }]}>
              {isSignUp ? 'لديك حساب بالفعل؟ ' : 'ليس لديك حساب؟ '}
            </Text>
            <TouchableOpacity
              onPress={() => {
                setIsSignUp(!isSignUp);
                setEmail('');
                setPassword('');
                setName('');
                setErrors({});
                setShowPassword(false);
              }}
              disabled={loading}
            >
              <Text style={[styles.footerLink, { color: currentColors.primary }]}>
                {isSignUp ? 'دخول' : 'إنشاء حساب'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Terms */}
          <Text style={[styles.termsText, { color: currentColors.textLight }]}>
            بالمتابعة، أنت توافق على شروط الخدمة وسياسة الخصوصية
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xl,
    ...shadows.md,
  },
  logo: {
    fontSize: 48,
    fontWeight: '800',
  },
  title: {
    ...typography.h1,
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...typography.body,
    textAlign: 'center',
  },
  errorBox: {
    borderWidth: 1,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  errorText: {
    ...typography.small,
  },
  form: {
    marginBottom: spacing.xl,
  },
  formGroup: {
    marginBottom: spacing.lg,
  },
  label: {
    ...typography.bodyMedium,
    marginBottom: spacing.sm,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
  },
  input: {
    flex: 1,
    paddingVertical: spacing.md,
    ...typography.body,
  },
  passwordToggle: {
    fontSize: 18,
    marginLeft: spacing.sm,
  },
  fieldError: {
    ...typography.xs,
    marginTop: spacing.xs,
  },
  button: {
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.md,
    alignItems: 'center',
    ...shadows.lg,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    ...typography.bodyBold,
    fontSize: 16,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.xl,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    marginHorizontal: spacing.md,
    ...typography.small,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.md,
    gap: spacing.md,
  },
  googleIcon: {
    fontSize: 20,
  },
  socialButtonText: {
    ...typography.bodyMedium,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.xl,
    marginBottom: spacing.lg,
  },
  footerText: {
    ...typography.small,
  },
  footerLink: {
    ...typography.smallMedium,
    fontWeight: '700',
  },
  termsText: {
    ...typography.xs,
    textAlign: 'center',
    marginTop: spacing.xl,
    lineHeight: 18,
  },
});