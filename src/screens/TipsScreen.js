import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../constants/theme';
import { interviewTips } from '../data/questions';

export default function TipsScreen() {
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [selectedTip, setSelectedTip] = useState(null);

  const categories = ['全部', '面试准备', '面试技巧', '英语面试', '注意事项', '心态调整', '常见问题'];

  const filteredTips = selectedCategory === '全部'
    ? interviewTips
    : interviewTips.filter(tip => tip.category === selectedCategory);

  const getCategoryColor = (category) => {
    switch (category) {
      case '面试准备': return COLORS.primary;
      case '面试技巧': return COLORS.secondary;
      case '英语面试': return COLORS.accent;
      case '注意事项': return COLORS.warning;
      case '心态调整': return COLORS.success;
      case '常见问题': return '#9B59B6';
      default: return COLORS.textLight;
    }
  };

  const getImportanceBadge = (importance) => {
    return importance === 'high' ? (
      <View style={styles.importanceBadge}>
        <Ionicons name="star" size={12} color={COLORS.card} />
        <Text style={styles.importanceText}>重要</Text>
      </View>
    ) : null;
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>面试技巧</Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryScroll}
        contentContainerStyle={styles.categoryContainer}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryChip,
              selectedCategory === category && styles.categoryChipActive,
            ]}
            onPress={() => setSelectedCategory(category)}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === category && styles.categoryTextActive,
              ]}
            >
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView style={styles.tipsList} showsVerticalScrollIndicator={false}>
        {filteredTips.map((tip) => (
          <TouchableOpacity
            key={tip.id}
            style={styles.tipCard}
            onPress={() => setSelectedTip(tip)}
          >
            <View style={styles.tipHeader}>
              <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(tip.category) + '20' }]}>
                <Text style={[styles.categoryBadgeText, { color: getCategoryColor(tip.category) }]}>
                  {tip.category}
                </Text>
              </View>
              {getImportanceBadge(tip.importance)}
            </View>
            <Text style={styles.tipTitle}>{tip.title}</Text>
            <Text style={styles.tipPreview} numberOfLines={2}>
              {tip.content}
            </Text>
            <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} style={styles.chevron} />
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Modal
        visible={selectedTip !== null}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setSelectedTip(null)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={() => setSelectedTip(null)}>
                <Ionicons name="close" size={24} color={COLORS.text} />
              </TouchableOpacity>
              <Text style={styles.modalTitle}>技巧详情</Text>
              <View style={{ width: 24 }} />
            </View>

            <ScrollView style={styles.modalBody}>
              <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(selectedTip?.category) + '20' }]}>
                <Text style={[styles.categoryBadgeText, { color: getCategoryColor(selectedTip?.category) }]}>
                  {selectedTip?.category}
                </Text>
              </View>

              <Text style={styles.modalTipTitle}>{selectedTip?.title}</Text>

              {getImportanceBadge(selectedTip?.importance) && (
                <View style={styles.modalImportanceBadge}>
                  <Ionicons name="star" size={16} color={COLORS.warning} />
                  <Text style={styles.modalImportanceText}>重要提示</Text>
                </View>
              )}

              <View style={styles.contentContainer}>
                <Text style={styles.contentText}>{selectedTip?.content}</Text>
              </View>

              <View style={styles.actionButtons}>
                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons name="bookmark-outline" size={20} color={COLORS.primary} />
                  <Text style={styles.actionButtonText}>收藏</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton}>
                  <Ionicons name="share-outline" size={20} color={COLORS.primary} />
                  <Text style={styles.actionButtonText}>分享</Text>
                </TouchableOpacity>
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
    padding: SPACING.lg,
    paddingBottom: SPACING.sm,
  },
  title: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  categoryScroll: {
    marginBottom: SPACING.md,
  },
  categoryContainer: {
    paddingHorizontal: SPACING.lg,
  },
  categoryChip: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.md,
    marginRight: SPACING.sm,
  },
  categoryChipActive: {
    backgroundColor: COLORS.primary,
  },
  categoryText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text,
  },
  categoryTextActive: {
    color: COLORS.card,
  },
  tipsList: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
  },
  tipCard: {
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
  tipHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  categoryBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.sm,
  },
  categoryBadgeText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: '500',
  },
  importanceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.warning,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.sm,
  },
  importanceText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.card,
    marginLeft: 4,
    fontWeight: '500',
  },
  tipTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  tipPreview: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textLight,
    lineHeight: 20,
    marginBottom: SPACING.sm,
  },
  chevron: {
    alignSelf: 'flex-end',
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
  modalTipTitle: {
    fontSize: FONT_SIZES.xl,
    fontWeight: 'bold',
    color: COLORS.text,
    marginVertical: SPACING.md,
  },
  modalImportanceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.warning + '20',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.md,
    alignSelf: 'flex-start',
  },
  modalImportanceText: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.warning,
    marginLeft: SPACING.sm,
    fontWeight: '500',
  },
  contentContainer: {
    backgroundColor: COLORS.background,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.lg,
  },
  contentText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
    lineHeight: 24,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: SPACING.lg,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary + '20',
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
  },
  actionButtonText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.primary,
    fontWeight: '500',
    marginLeft: SPACING.sm,
  },
});
