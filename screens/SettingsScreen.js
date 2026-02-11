import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../constants/theme';
import { Storage } from '../utils/storage';
import { majorQuestions } from '../data/questions';

export default function SettingsScreen() {
  const [selectedMajor, setSelectedMajor] = useState('计算机科学与技术');
  const [studyReminder, setStudyReminder] = useState(true);
  const [reminderTime, setReminderTime] = useState('09:00');
  const [showMajorModal, setShowMajorModal] = useState(false);

  const majors = Object.keys(majorQuestions);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const settings = await Storage.getSettings();
    if (settings) {
      setSelectedMajor(settings.selectedMajor || '计算机科学与技术');
      setStudyReminder(settings.studyReminder !== undefined ? settings.studyReminder : true);
      setReminderTime(settings.reminderTime || '09:00');
    }
  };

  const saveSettings = async () => {
    const settings = {
      selectedMajor,
      studyReminder,
      reminderTime,
    };
    await Storage.saveSettings(settings);
    Alert.alert('保存成功', '设置已保存');
  };

  const handleClearData = async () => {
    Alert.alert(
      '确认清除',
      '这将清除所有学习记录和收藏，确定要继续吗？',
      [
        { text: '取消', style: 'cancel' },
        {
          text: '确定',
          style: 'destructive',
          onPress: async () => {
            const success = await Storage.clearAll();
            if (success) {
              Alert.alert('清除成功', '所有数据已清除');
            } else {
              Alert.alert('清除失败', '请稍后重试');
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>设置</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>学习设置</Text>

          <TouchableOpacity
            style={styles.settingItem}
            onPress={() => setShowMajorModal(true)}
          >
            <View style={styles.settingInfo}>
              <Ionicons name="book-outline" size={24} color={COLORS.primary} />
              <Text style={styles.settingLabel}>专业选择</Text>
            </View>
            <View style={styles.settingValue}>
              <Text style={styles.settingValueText}>{selectedMajor}</Text>
              <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
            </View>
          </TouchableOpacity>

          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Ionicons name="notifications-outline" size={24} color={COLORS.primary} />
              <Text style={styles.settingLabel}>学习提醒</Text>
            </View>
            <TouchableOpacity
              style={[styles.toggle, studyReminder && styles.toggleActive]}
              onPress={() => setStudyReminder(!studyReminder)}
            >
              <View style={[styles.toggleDot, studyReminder && styles.toggleDotActive]} />
            </TouchableOpacity>
          </View>

          {studyReminder && (
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Ionicons name="time-outline" size={24} color={COLORS.primary} />
                <Text style={styles.settingLabel}>提醒时间</Text>
              </View>
              <View style={styles.timeSelector}>
                <TextInput
                  style={styles.timeInput}
                  value={reminderTime}
                  onChangeText={setReminderTime}
                  placeholder="09:00"
                  maxLength={5}
                />
              </View>
            </View>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>数据管理</Text>

          <TouchableOpacity style={styles.settingItem} onPress={handleClearData}>
            <View style={styles.settingInfo}>
              <Ionicons name="trash-outline" size={24} color={COLORS.error} />
              <Text style={[styles.settingLabel, styles.settingLabelDanger]}>清除所有数据</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>关于</Text>

          <View style={styles.settingItem}>
            <View style={styles.settingInfo}>
              <Ionicons name="information-circle-outline" size={24} color={COLORS.primary} />
              <Text style={styles.settingLabel}>版本</Text>
            </View>
            <Text style={styles.settingValueText}>1.0.0</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={saveSettings}>
          <Text style={styles.saveButtonText}>保存设置</Text>
        </TouchableOpacity>

        <Text style={styles.footerText}>
          考研复试助手 - 助你成功上岸
        </Text>
      </ScrollView>

      <Modal
        visible={showMajorModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowMajorModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>选择专业</Text>
              <TouchableOpacity onPress={() => setShowMajorModal(false)}>
                <Ionicons name="close" size={24} color={COLORS.text} />
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.modalBody}>
              {majors.map((major) => (
                <TouchableOpacity
                  key={major}
                  style={[
                    styles.majorOption,
                    selectedMajor === major && styles.majorOptionActive,
                  ]}
                  onPress={() => {
                    setSelectedMajor(major);
                    setShowMajorModal(false);
                  }}
                >
                  <Text
                    style={[
                      styles.majorOptionText,
                      selectedMajor === major && styles.majorOptionTextActive,
                    ]}
                  >
                    {major}
                  </Text>
                  {selectedMajor === major && (
                    <Ionicons name="checkmark" size={20} color={COLORS.primary} />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    padding: SPACING.lg,
    paddingBottom: SPACING.sm,
  },
  title: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  content: {
    flex: 1,
  },
  section: {
    marginBottom: SPACING.lg,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textLight,
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingLabel: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
    marginLeft: SPACING.md,
  },
  settingLabelDanger: {
    color: COLORS.error,
  },
  settingValue: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingValueText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.textLight,
    marginRight: SPACING.sm,
  },
  toggle: {
    width: 48,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.border,
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  toggleActive: {
    backgroundColor: COLORS.primary,
  },
  toggleDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.card,
  },
  toggleDotActive: {
    transform: [{ translateX: 20 }],
  },
  timeSelector: {
    backgroundColor: COLORS.background,
    borderRadius: BORDER_RADIUS.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  timeInput: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
    minWidth: 60,
    textAlign: 'center',
  },
  saveButton: {
    backgroundColor: COLORS.primary,
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.lg,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
  },
  saveButtonText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.card,
    fontWeight: 'bold',
  },
  footerText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textLight,
    textAlign: 'center',
    marginBottom: SPACING.xl,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    padding: SPACING.xl,
  },
  modalContent: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    maxHeight: '70%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  modalTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  modalBody: {
    padding: SPACING.md,
  },
  majorOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.sm,
  },
  majorOptionActive: {
    backgroundColor: COLORS.primary + '10',
  },
  majorOptionText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
  },
  majorOptionTextActive: {
    color: COLORS.primary,
    fontWeight: '500',
  },
});
