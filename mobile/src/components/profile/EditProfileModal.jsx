import { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppButton, AppCard, AppIcon, AppText } from '@/src/components/common';
import { useTheme } from '@/src/hooks/useTheme';

function sanitizeDecimal(text) {
  const cleaned = String(text ?? '').replace(/[^0-9.]/g, '');
  const parts = cleaned.split('.');
  if (parts.length <= 1) return cleaned;
  return `${parts[0]}.${parts.slice(1).join('')}`;
}

export function EditProfileModal({
  visible,
  profile,
  onClose,
  onSave,
}) {
  const { colors, tokens } = useTheme();
  const [fullName, setFullName] = useState(profile.user.fullName);
  const [handle, setHandle] = useState(profile.user.handle);
  const [bio, setBio] = useState(profile.user.bio);
  const [heightCm, setHeightCm] = useState(String(profile.heightCm));
  const [weightKg, setWeightKg] = useState(String(profile.weightKg));
  const [error, setError] = useState('');

  useEffect(() => {
    if (visible) {
      setFullName(profile.user.fullName);
      setHandle(profile.user.handle);
      setBio(profile.user.bio);
      setHeightCm(String(profile.heightCm));
      setWeightKg(String(profile.weightKg));
      setError('');
    }
  }, [visible, profile]);

  const handleSubmit = () => {
    const res = onSave({ fullName, handle, bio, heightCm, weightKg });
    if (!res.ok) {
      setError(res.error);
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}>
      <SafeAreaView
        edges={['top', 'bottom', 'left', 'right']}
        style={[styles.safeArea, { backgroundColor: colors.background }]}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={[
              styles.content,
              { paddingHorizontal: tokens.layout.screenPadding },
            ]}>
            <View style={styles.headerRow}>
              <View>
                <AppText variant="label" color={colors.accentText}>
                  ATHLETE DETAILS
                </AppText>
                <AppText variant="title">Edit Profile</AppText>
              </View>

              <Pressable
                onPress={onClose}
                accessibilityRole="button"
                accessibilityLabel="Close edit profile modal"
                style={({ pressed }) => [
                  styles.closeBtn,
                  {
                    backgroundColor: colors.surfaceElevated,
                    borderColor: colors.border,
                    borderRadius: tokens.radius.pill,
                    minWidth: tokens.layout.minTouchTarget,
                    minHeight: tokens.layout.minTouchTarget,
                    opacity: pressed ? 0.8 : 1,
                  },
                ]}>
                <AppIcon name="close" size={18} color={colors.text} />
              </Pressable>
            </View>

            <AppCard style={styles.formCard}>
              <View style={styles.field}>
                <AppText variant="caption" color={colors.textSecondary}>
                  Full Name *
                </AppText>
                <TextInput
                  value={fullName}
                  onChangeText={(text) => {
                    setError('');
                    setFullName(text);
                  }}
                  placeholder="Your name"
                  placeholderTextColor={colors.textMuted}
                  style={[
                    styles.input,
                    tokens.typography.body,
                    {
                      backgroundColor: colors.surfaceMuted,
                      borderColor: colors.border,
                      borderRadius: tokens.radius.md,
                      color: colors.text,
                    },
                  ]}
                />
              </View>

              <View style={styles.field}>
                <AppText variant="caption" color={colors.textSecondary}>
                  Handle
                </AppText>
                <TextInput
                  value={handle}
                  onChangeText={setHandle}
                  placeholder="@handle"
                  placeholderTextColor={colors.textMuted}
                  autoCapitalize="none"
                  style={[
                    styles.input,
                    tokens.typography.body,
                    {
                      backgroundColor: colors.surfaceMuted,
                      borderColor: colors.border,
                      borderRadius: tokens.radius.md,
                      color: colors.text,
                    },
                  ]}
                />
              </View>

              <View style={styles.field}>
                <AppText variant="caption" color={colors.textSecondary}>
                  Bio
                </AppText>
                <TextInput
                  value={bio}
                  onChangeText={setBio}
                  placeholder="Training focus or motto"
                  placeholderTextColor={colors.textMuted}
                  multiline
                  style={[
                    styles.input,
                    styles.bioInput,
                    tokens.typography.body,
                    {
                      backgroundColor: colors.surfaceMuted,
                      borderColor: colors.border,
                      borderRadius: tokens.radius.md,
                      color: colors.text,
                    },
                  ]}
                />
              </View>

              <View style={styles.rowFields}>
                <View style={[styles.field, styles.flex]}>
                  <AppText variant="caption" color={colors.textSecondary}>
                    Height (cm) *
                  </AppText>
                  <TextInput
                    value={heightCm}
                    onChangeText={(text) => {
                      setError('');
                      setHeightCm(String(text ?? '').replace(/[^0-9]/g, ''));
                    }}
                    keyboardType="number-pad"
                    maxLength={3}
                    placeholder="178"
                    placeholderTextColor={colors.textMuted}
                    style={[
                      styles.input,
                      tokens.typography.body,
                      {
                        backgroundColor: colors.surfaceMuted,
                        borderColor: colors.border,
                        borderRadius: tokens.radius.md,
                        color: colors.text,
                      },
                    ]}
                  />
                </View>

                <View style={[styles.field, styles.flex]}>
                  <AppText variant="caption" color={colors.textSecondary}>
                    Weight (kg) *
                  </AppText>
                  <TextInput
                    value={weightKg}
                    onChangeText={(text) => {
                      setError('');
                      setWeightKg(sanitizeDecimal(text));
                    }}
                    keyboardType="decimal-pad"
                    maxLength={6}
                    placeholder="76.4"
                    placeholderTextColor={colors.textMuted}
                    style={[
                      styles.input,
                      tokens.typography.body,
                      {
                        backgroundColor: colors.surfaceMuted,
                        borderColor: colors.border,
                        borderRadius: tokens.radius.md,
                        color: colors.text,
                      },
                    ]}
                  />
                </View>
              </View>

              {error ? (
                <AppText variant="caption" color={colors.danger}>
                  {error}
                </AppText>
              ) : null}

              <AppButton title="Save Changes" icon="check" onPress={handleSubmit} fullWidth />
            </AppCard>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  content: {
    paddingTop: 14,
    paddingBottom: 32,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  closeBtn: {
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  formCard: {
    gap: 14,
  },
  field: {
    gap: 6,
  },
  rowFields: {
    flexDirection: 'row',
    gap: 10,
  },
  input: {
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    minHeight: 44,
  },
  bioInput: {
    minHeight: 74,
    textAlignVertical: 'top',
  },
});

export default EditProfileModal;
