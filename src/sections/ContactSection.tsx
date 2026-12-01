import React, { useState } from 'react';
import {
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  ViewStyle,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PROFILE } from '../data/portfolioData';
import { SHADOWS, SPACING } from '../theme/theme';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { openSafeExternalUrl } from '../utils/safeLinks';
import { ActionButton } from '../components/ActionButton';
import { HoverCard } from '../components/HoverCard';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { SectionHeader } from '../components/SectionHeader';

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (Platform.OS === 'web' && typeof navigator !== 'undefined' && navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  if (Platform.OS === 'web' && typeof document !== 'undefined') {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  }
  return false;
}

export function ContactSection() {
  const { colors, isDark } = useTheme();
  const { showToast } = useToast();
  const { width } = useWindowDimensions();
  const isWide = width >= 900;
  const isMobile = width < 560;

  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [emailSubject, setEmailSubject] = useState('Community Management Inquiry');
  const [emailBody, setEmailBody] = useState(
    'Hi _IDK,\n\nI would like to discuss Community Management for our Minecraft server.\n\nServer Name:\nRole Needed:'
  );

  const handleCopy = async (key: string, value: string, label: string) => {
    const ok = await copyTextToClipboard(value);
    if (ok) {
      setCopiedKey(key);
      showToast(`${label} copied to clipboard`);
      setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2200);
    } else {
      showToast('Clipboard blocked — please copy manually');
    }
  };

  const handleOpenGmail = async () => {
    const subject = encodeURIComponent(emailSubject.trim() || 'Community Management Inquiry');
    const body = encodeURIComponent(emailBody.trim());
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      PROFILE.email
    )}&su=${subject}&body=${body}`;
    const opened = await openSafeExternalUrl(gmailUrl);
    if (opened) {
      showToast('Opening Gmail compose...');
      setEmailModalOpen(false);
    } else {
      showToast('Unable to open browser tab — try copying email');
    }
  };

  return (
    <View
      style={[
        styles.section,
        {
          backgroundColor: colors.canvas,
          borderBottomColor: colors.borderLight,
          paddingVertical: isMobile ? SPACING.sectionVerticalMobile : SPACING.sectionVerticalDesktop,
          paddingHorizontal: isMobile ? SPACING.horizontalMobile : SPACING.horizontalDesktop,
        },
      ]}
    >
      <View style={styles.container}>
        <SectionHeader
          eyebrow="Reach Out To Me"
          title="Contact Me"
          subtitle="Reach out on Discord or Email anytime — GMT +5 adjusted for EU & NA."
        />

        {/* Signature 2-Column Sir_portfolio Layout: LocationCard (left) + GetInTouch (right) */}
        <View style={[styles.grid, isWide ? styles.gridRow : styles.gridCol]}>
          {/* Left Column: LocationCard (from Sir_portfolio) */}
          <RevealOnScroll
            variant="slide-left"
            delay={40}
            style={isWide ? styles.locationCol : styles.fullWidth}
          >
            <HoverCard
              style={[
                styles.locationCard,
                {
                  backgroundColor: colors.cardBg,
                  borderColor: colors.borderLight,
                },
              ]}
            >
              <View style={styles.locationHeader}>
                <View style={[styles.iconTile, { backgroundColor: colors.blueSoftBg }]}>
                  <Ionicons name="location" size={20} color={colors.bluePrimary} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.locationTitle, { color: colors.textPrimary }]}>
                    My Location
                  </Text>
                  <Text style={[styles.locationSub, { color: colors.textSecondary }]}>
                    {PROFILE.country} • {PROFILE.timezone}
                  </Text>
                </View>
              </View>

              <View
                style={[
                  styles.mapPlaceholder,
                  {
                    backgroundColor: colors.surfaceSoft,
                    borderColor: colors.borderLight,
                  },
                ]}
              >
                <View style={[styles.pinRing, { borderColor: colors.borderMedium }]}>
                  <View style={[styles.pinCircle, { backgroundColor: colors.blueSoftBg }]}>
                    <Ionicons name="earth" size={34} color={colors.bluePrimary} />
                  </View>
                </View>
                <Text style={[styles.pinTitle, { color: colors.textPrimary }]}>
                  {PROFILE.country} ({PROFILE.timezone})
                </Text>
                <Text style={[styles.pinDesc, { color: colors.textSecondary }]}>
                  Adjusted schedule for EU &amp; NA servers — always there whenever you need me :)
                </Text>
              </View>
            </HoverCard>
          </RevealOnScroll>

          {/* Right Column: Get in Touch Card (from Sir_portfolio) */}
          <RevealOnScroll
            variant="slide-right"
            delay={120}
            style={isWide ? styles.getInTouchCol : styles.fullWidth}
          >
            <HoverCard
              style={[
                styles.getInTouchCard,
                {
                  backgroundColor: colors.cardBg,
                  borderColor: colors.borderLight,
                },
              ]}
            >
              <Text style={[styles.getInTouchTitle, { color: colors.textPrimary }]}>
                Get in Touch
              </Text>

              {/* Discord Block */}
              <View
                style={[
                  styles.channelBlock,
                  {
                    backgroundColor: colors.surfaceSoft,
                    borderColor: colors.borderLight,
                  },
                ]}
              >
                <View style={styles.channelHeader}>
                  <View
                    style={[
                      styles.iconTile,
                      {
                        backgroundColor: isDark ? 'rgba(99, 102, 241, 0.2)' : '#EEF2FF',
                      },
                    ]}
                  >
                    <Ionicons
                      name="logo-discord"
                      size={22}
                      color={isDark ? '#818CF8' : '#4F46E5'}
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.channelLabel, { color: colors.textMuted }]}>Discord</Text>
                    <Text style={[styles.channelValue, { color: colors.textPrimary }]}>
                      {PROFILE.discordUsername}
                    </Text>
                    <Text style={[styles.channelMeta, { color: colors.textSecondary }]}>
                      ID: {PROFILE.discordId}
                    </Text>
                  </View>
                </View>

                <View style={styles.buttonRow}>
                  <ActionButton
                    label={copiedKey === 'discord-user' ? 'Username Copied!' : 'Copy Username'}
                    iconName={copiedKey === 'discord-user' ? 'checkmark-circle' : 'copy-outline'}
                    variant={copiedKey === 'discord-user' ? 'emerald' : 'primary'}
                    compact
                    onPress={() =>
                      handleCopy('discord-user', PROFILE.discordUsername, 'Discord username')
                    }
                  />
                  <ActionButton
                    label={copiedKey === 'discord-id' ? 'ID Copied!' : 'Copy ID'}
                    iconName={
                      copiedKey === 'discord-id' ? 'checkmark-circle' : 'finger-print-outline'
                    }
                    variant={copiedKey === 'discord-id' ? 'emerald' : 'secondary'}
                    compact
                    onPress={() => handleCopy('discord-id', PROFILE.discordId, 'Discord User ID')}
                  />
                  <ActionButton
                    label="Open Profile"
                    iconName="open-outline"
                    variant="secondary"
                    compact
                    onPress={() =>
                      openSafeExternalUrl(`https://discord.com/users/${PROFILE.discordId}`)
                    }
                  />
                </View>
              </View>

              {/* Email Block */}
              <View
                style={[
                  styles.channelBlock,
                  {
                    backgroundColor: colors.surfaceSoft,
                    borderColor: colors.borderLight,
                  },
                ]}
              >
                <View style={styles.channelHeader}>
                  <View style={[styles.iconTile, { backgroundColor: colors.blueSoftBg }]}>
                    <Ionicons name="mail" size={21} color={colors.bluePrimary} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.channelLabel, { color: colors.textMuted }]}>Email</Text>
                    <Text style={[styles.channelValue, { color: colors.textPrimary }]}>
                      {PROFILE.email}
                    </Text>
                    <Text style={[styles.channelMeta, { color: colors.textSecondary }]}>
                      Server proposals &amp; management inquiries
                    </Text>
                  </View>
                </View>

                <View style={styles.buttonRow}>
                  <ActionButton
                    label="Send Email"
                    iconName="send-outline"
                    variant="primary"
                    compact
                    onPress={() => setEmailModalOpen(true)}
                  />
                  <ActionButton
                    label={copiedKey === 'email' ? 'Email Copied!' : 'Copy Email'}
                    iconName={copiedKey === 'email' ? 'checkmark-circle' : 'copy-outline'}
                    variant={copiedKey === 'email' ? 'emerald' : 'secondary'}
                    compact
                    onPress={() => handleCopy('email', PROFILE.email, 'Email address')}
                  />
                </View>
              </View>
            </HoverCard>
          </RevealOnScroll>
        </View>
      </View>

      {/* Send Email Modal (Open in Gmail + Copy Email ONLY) */}
      <Modal
        visible={emailModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setEmailModalOpen(false)}
      >
        <View style={styles.modalBackdrop}>
          <Pressable
            style={styles.backdropDismiss}
            onPress={() => setEmailModalOpen(false)}
            accessibilityLabel="Close email dialog"
          />
          <View
            style={[
              styles.modalCard,
              SHADOWS.cardHover,
              {
                backgroundColor: colors.cardBg,
                borderColor: colors.borderMedium,
              },
            ]}
          >
            <View style={styles.modalHeader}>
              <View style={styles.modalTitleRow}>
                <View style={[styles.modalIcon, { backgroundColor: colors.blueSoftBg }]}>
                  <Ionicons name="mail-open-outline" size={20} color={colors.bluePrimary} />
                </View>
                <View>
                  <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>
                    Send Email to {PROFILE.handle}
                  </Text>
                  <Text style={[styles.modalRecipient, { color: colors.bluePrimary }]}>
                    {PROFILE.email}
                  </Text>
                </View>
              </View>
              <Pressable
                onPress={() => setEmailModalOpen(false)}
                accessibilityRole="button"
                accessibilityLabel="Close email popup"
                style={[
                  styles.closeButton,
                  {
                    backgroundColor: colors.surfaceSoft,
                    borderColor: colors.borderLight,
                  },
                  Platform.OS === 'web'
                    ? ({ cursor: 'pointer' } as unknown as ViewStyle)
                    : undefined,
                ]}
              >
                <Ionicons name="close" size={18} color={colors.textPrimary} />
              </Pressable>
            </View>

            <View style={styles.modalField}>
              <Text style={[styles.modalFieldLabel, { color: colors.textSecondary }]}>Subject</Text>
              <TextInput
                value={emailSubject}
                onChangeText={setEmailSubject}
                placeholder="Community Management Inquiry"
                placeholderTextColor={colors.textMuted}
                style={[
                  styles.modalInput,
                  {
                    backgroundColor: colors.surfaceSoft,
                    borderColor: colors.borderLight,
                    color: colors.textPrimary,
                  },
                ]}
              />
            </View>

            <View style={styles.modalField}>
              <Text style={[styles.modalFieldLabel, { color: colors.textSecondary }]}>
                Message (Optional)
              </Text>
              <TextInput
                value={emailBody}
                onChangeText={setEmailBody}
                multiline
                numberOfLines={4}
                placeholder="Write your message..."
                placeholderTextColor={colors.textMuted}
                style={[
                  styles.modalInput,
                  styles.modalTextarea,
                  {
                    backgroundColor: colors.surfaceSoft,
                    borderColor: colors.borderLight,
                    color: colors.textPrimary,
                  },
                ]}
              />
            </View>

            <View style={styles.modalActions}>
              <ActionButton
                label="Open in Gmail"
                iconName="logo-google"
                variant="primary"
                onPress={handleOpenGmail}
              />
              <ActionButton
                label={copiedKey === 'modal-email' ? 'Copied!' : 'Copy Email'}
                iconName={copiedKey === 'modal-email' ? 'checkmark-circle' : 'copy-outline'}
                variant={copiedKey === 'modal-email' ? 'emerald' : 'secondary'}
                onPress={() => handleCopy('modal-email', PROFILE.email, 'Email address')}
              />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    borderBottomWidth: 1,
  },
  container: {
    width: '100%',
    maxWidth: SPACING.maxContentWidth,
    alignSelf: 'center',
  },
  grid: {
    gap: 22,
  },
  gridRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  gridCol: {
    flexDirection: 'column',
  },
  locationCol: {
    flex: 0.85,
  },
  getInTouchCol: {
    flex: 1.15,
  },
  fullWidth: {
    width: '100%',
  },
  locationCard: {
    borderRadius: 18,
    borderWidth: 1.5,
    padding: 22,
    gap: 18,
    height: '100%',
  },
  locationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  locationTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  locationSub: {
    fontSize: 13.5,
    marginTop: 2,
  },
  mapPlaceholder: {
    flex: 1,
    minHeight: 220,
    borderRadius: 14,
    borderWidth: 1,
    padding: 22,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  pinRing: {
    width: 82,
    height: 82,
    borderRadius: 41,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  pinCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinTitle: {
    fontSize: 16,
    fontWeight: '800',
    textAlign: 'center',
  },
  pinDesc: {
    fontSize: 13.5,
    lineHeight: 20,
    textAlign: 'center',
    maxWidth: 280,
  },
  getInTouchCard: {
    borderRadius: 18,
    borderWidth: 1.5,
    padding: 22,
    gap: 14,
  },
  getInTouchTitle: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 4,
  },
  channelBlock: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
    gap: 14,
  },
  channelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconTile: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  channelLabel: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.7,
    marginBottom: 2,
  },
  channelValue: {
    fontSize: 16.5,
    fontWeight: '800',
  },
  channelMeta: {
    fontSize: 12.5,
    marginTop: 2,
  },
  buttonRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(6, 15, 34, 0.58)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  backdropDismiss: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  modalCard: {
    width: '100%',
    maxWidth: 500,
    borderRadius: 22,
    borderWidth: 1.5,
    padding: 24,
    zIndex: 2,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginBottom: 18,
  },
  modalTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  modalIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  modalRecipient: {
    fontSize: 13.5,
    fontWeight: '700',
    marginTop: 2,
  },
  closeButton: {
    width: 34,
    height: 34,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalField: {
    marginBottom: 14,
  },
  modalFieldLabel: {
    fontSize: 12.5,
    fontWeight: '700',
    marginBottom: 6,
  },
  modalInput: {
    borderRadius: 11,
    borderWidth: 1.5,
    paddingHorizontal: 13,
    paddingVertical: 10,
    fontSize: 14,
  },
  modalTextarea: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
  modalActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 6,
  },
});
