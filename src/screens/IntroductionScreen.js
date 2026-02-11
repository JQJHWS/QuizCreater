import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, TextInput, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../constants/theme';
import { selfIntroductionTemplates } from '../data/questions';
import { Storage } from '../utils/storage';

export default function IntroductionScreen() {
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [customIntro, setCustomIntro] = useState('');
  const [showCustomModal, setShowCustomModal] = useState(false);

  const handleUseTemplate = (template) => {
    setSelectedTemplate(template);
  };

  const handleCopyTemplate = (template) => {
    Alert.alert('复制成功', '模板内容已复制到剪贴板');
  };

  const handleSaveCustom = async () => {
    if (customIntro.trim()) {
      await Storage.addPracticeHistory({
        type: 'custom_introduction',
        content: customIntro,
        timestamp: new Date().toISOString(),
      });
      Alert.alert('保存成功', '自定义自我介绍已保存');
      setShowCustomModal(false);
      setCustomIntro('');
    } else {
      Alert.alert('提示', '请输入自我介绍内容');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>自我介绍模板</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setShowCustomModal(true)}
        >
          <Ionicons name="add" size={24} color={COLORS.card} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.templateList} showsVerticalScrollIndicator={false}>
        <View style={styles.tipCard}>
          <Ionicons name="information-circle" size={24} color={COLORS.primary} />
          <Text style={styles.tipText}>
            选择适合你的模板，根据实际情况进行修改。记住要自然流畅，不要生硬背诵。
          </Text>
        </View>

        {selfIntroductionTemplates.map((template) => (
          <TouchableOpacity
            key={template.id}
            style={styles.templateCard}
            onPress={() => handleUseTemplate(template)}
          >
            <View style={styles.templateHeader}>
              <View style={styles.templateInfo}>
                <Text style={styles.templateTitle}>{template.title}</Text>
                <View style={styles.durationBadge}>
                  <Ionicons name="time-outline" size={14} color={COLORS.textLight} />
                  <Text style={styles.durationText}>{template.duration}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
            </View>
            <Text style={styles.templatePreview} numberOfLines={3}>
              {template.content.substring(0, 100)}...
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Modal
        visible={selectedTemplate !== null}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setSelectedTemplate(null)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={() => setSelectedTemplate(null)}>
                <Ionicons name="close" size={24} color={COLORS.text} />
              </TouchableOpacity>
              <Text style={styles.modalTitle}>模板详情</Text>
              <TouchableOpacity onPress={() => handleCopyTemplate(selectedTemplate)}>
                <Ionicons name="copy-outline" size={24} color={COLORS.primary} />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody}>
              <Text style={styles.modalTemplateTitle}>{selectedTemplate?.title}</Text>
              <View style={styles.durationBadge}>
                <Ionicons name="time-outline" size={14} color={COLORS.textLight} />
                <Text style={styles.durationText}>{selectedTemplate?.duration}</Text>
              </View>

              <View style={styles.contentContainer}>
                <Text style={styles.contentLabel}>模板内容：</Text>
                <Text style={styles.contentText}>{selectedTemplate?.content}</Text>
              </View>

              <View style={styles.tipsContainer}>
                <Text style={styles.tipsTitle}>使用建议：</Text>
                <Text style={styles.tipsText}>
                  1. 将[姓名]、[学校]等占位符替换为你的实际信息{'\n'}
                  2. 根据目标院校和专业调整内容{'\n'}
                  3. 控制在建议时长内，语速适中{'\n'}
                  4. 多次练习，做到自然流畅{'\n'}
                  5. 准备中英文两个版本
                </Text>
              </View>

              <TouchableOpacity style={styles.practiceButton}>
                <Ionicons name="mic-outline" size={20} color={COLORS.card} />
                <Text style={styles.practiceButtonText}>开始练习</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>

      <Modal
        visible={showCustomModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowCustomModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={() => setShowCustomModal(false)}>
                <Ionicons name="close" size={24} color={COLORS.text} />
              </TouchableOpacity>
              <Text style={styles.modalTitle}>自定义自我介绍</Text>
              <TouchableOpacity onPress={handleSaveCustom}>
                <Ionicons name="checkmark" size={24} color={COLORS.primary} />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody}>
              <Text style={styles.inputLabel}>自我介绍内容：</Text>
              <TextInput
                style={styles.textInput}
                placeholder="在这里输入你的自我介绍..."
                placeholderTextColor={COLORS.textLight}
                multiline
                numberOfLines={10}
                value={customIntro}
                onChangeText={setCustomIntro}
                textAlignVertical="top"
              />

              <View style={styles.wordCount}>
                <Text style={styles.wordCountText}>
                  字数：{customIntro.length}
                </Text>
                <Text style={styles.suggestedTime}>
                  预计时长：{Math.ceil(customIntro.length / 150)} 分钟
                </Text>
              </View>

              <View style={styles.tipsContainer}>
                <Text style={styles.tipsTitle}>写作建议：</Text>
                <Text style={styles.tipsText}>
                  • 开头：礼貌问候，介绍姓名和学校{'\n'}
                  • 中间：学术背景、科研经历、实践能力{'\n'}
                  • 结尾：表达对目标院校的向往和决心{'\n'}
                  • 控制在2-3分钟，约300-500字
                </Text>
              </View>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  title: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  templateList: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
  },
  tipCard: {
    flexDirection: 'row',
    backgroundColor: COLORS.primary + '10',
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.lg,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  tipText: {
    flex: 1,
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
    marginLeft: SPACING.sm,
    lineHeight: 20,
  },
  templateCard: {
    backgroundColor: COLORS.card,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  templateHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  templateInfo: {
    flex: 1,
  },
  templateTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  durationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  durationText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textLight,
    marginLeft: 4,
  },
  templatePreview: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textLight,
    lineHeight: 20,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.card,
    borderTopLeftRadius: BORDER_RADIUS.xl,
    borderTopRightRadius: BORDER_RADIUS.xl,
    maxHeight: '90%',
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
    padding: SPACING.lg,
  },
  modalTemplateTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  contentContainer: {
    backgroundColor: COLORS.background,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.lg,
  },
  contentLabel: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textLight,
    marginBottom: SPACING.sm,
  },
  contentText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
    lineHeight: 24,
  },
  tipsContainer: {
    backgroundColor: COLORS.warning + '10',
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.lg,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.warning,
  },
  tipsTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  tipsText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
    lineHeight: 22,
  },
  practiceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.lg,
  },
  practiceButtonText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.card,
    fontWeight: 'bold',
    marginLeft: SPACING.sm,
  },
  inputLabel: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
    fontWeight: '500',
    marginBottom: SPACING.sm,
  },
  textInput: {
    backgroundColor: COLORS.background,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
    minHeight: 200,
    marginBottom: SPACING.md,
  },
  wordCount: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.lg,
  },
  wordCountText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textLight,
  },
  suggestedTime: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.primary,
    fontWeight: '500',
  },
});
