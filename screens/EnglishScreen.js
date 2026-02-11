import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Modal, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from '../constants/theme';
import { englishQuestions } from '../data/questions';
import { Storage } from '../utils/storage';

export default function EnglishScreen() {
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [favorites, setFavorites] = useState([]);

  const categories = ['全部', '自我介绍', '学术背景', '研究计划', '未来规划', '常见问题'];

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    const favs = await Storage.getFavorites();
    setFavorites(favs);
  };

  const filteredQuestions = selectedCategory === '全部'
    ? englishQuestions
    : englishQuestions.filter(q => q.category === selectedCategory);

  const toggleFavorite = async (question) => {
    const isFav = favorites.some(f => f.id === question.id);
    if (isFav) {
      await Storage.removeFavorite(question.id);
      setFavorites(favorites.filter(f => f.id !== question.id));
    } else {
      await Storage.addFavorite(question);
      setFavorites([...favorites, question]);
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy': return COLORS.success;
      case 'medium': return COLORS.warning;
      case 'hard': return COLORS.error;
      default: return COLORS.textLight;
    }
  };

  const getDifficultyText = (difficulty) => {
    switch (difficulty) {
      case 'easy': return '简单';
      case 'medium': return '中等';
      case 'hard': return '困难';
      default: return '';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>英语口语练习</Text>
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={() => {
            const favQuestions = englishQuestions.filter(q => favorites.some(f => f.id === q.id));
            if (favQuestions.length === 0) {
              Alert.alert('提示', '还没有收藏的问题');
            }
          }}
        >
          <Ionicons name="heart" size={24} color={COLORS.accent} />
          <Text style={styles.favoriteCount}>{favorites.filter(f => f.category === '英语').length}</Text>
        </TouchableOpacity>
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

      <ScrollView style={styles.questionList} showsVerticalScrollIndicator={false}>
        {filteredQuestions.map((question) => {
          const isFav = favorites.some(f => f.id === question.id);
          return (
            <TouchableOpacity
              key={question.id}
              style={styles.questionCard}
              onPress={() => {
                setSelectedQuestion(question);
                setShowAnswer(false);
              }}
            >
              <View style={styles.questionHeader}>
                <View style={styles.categoryTag}>
                  <Text style={styles.categoryTagText}>{question.category}</Text>
                </View>
                <TouchableOpacity
                  style={styles.favoriteIcon}
                  onPress={() => toggleFavorite(question)}
                >
                  <Ionicons
                    name={isFav ? 'heart' : 'heart-outline'}
                    size={20}
                    color={isFav ? COLORS.accent : COLORS.textLight}
                  />
                </TouchableOpacity>
              </View>
              <Text style={styles.questionText}>{question.question}</Text>
              <View style={styles.questionFooter}>
                <View style={styles.difficultyBadge}>
                  <View style={[styles.difficultyDot, { backgroundColor: getDifficultyColor(question.difficulty) }]} />
                  <Text style={styles.difficultyText}>{getDifficultyText(question.difficulty)}</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={COLORS.textLight} />
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <Modal
        visible={selectedQuestion !== null}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setSelectedQuestion(null)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={() => setSelectedQuestion(null)}>
                <Ionicons name="close" size={24} color={COLORS.text} />
              </TouchableOpacity>
              <Text style={styles.modalTitle}>问题详情</Text>
              <TouchableOpacity onPress={() => toggleFavorite(selectedQuestion)}>
                <Ionicons
                  name={favorites.some(f => f.id === selectedQuestion?.id) ? 'heart' : 'heart-outline'}
                  size={24}
                  color={favorites.some(f => f.id === selectedQuestion?.id) ? COLORS.accent : COLORS.textLight}
                />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody}>
              <View style={styles.categoryTag}>
                <Text style={styles.categoryTagText}>{selectedQuestion?.category}</Text>
              </View>
              <Text style={styles.modalQuestion}>{selectedQuestion?.question}</Text>

              <TouchableOpacity
                style={styles.showAnswerButton}
                onPress={() => setShowAnswer(!showAnswer)}
              >
                <Ionicons name={showAnswer ? 'eye-off' : 'eye'} size={20} color={COLORS.primary} />
                <Text style={styles.showAnswerText}>
                  {showAnswer ? '隐藏答案' : '查看答案'}
                </Text>
              </TouchableOpacity>

              {showAnswer && (
                <View style={styles.answerContainer}>
                  <Text style={styles.answerLabel}>参考答案：</Text>
                  <Text style={styles.answerText}>{selectedQuestion?.answer}</Text>
                </View>
              )}

              <View style={styles.practiceSection}>
                <Text style={styles.practiceLabel}>练习记录：</Text>
                <TextInput
                  style={styles.practiceInput}
                  placeholder="在这里记录你的练习笔记..."
                  placeholderTextColor={COLORS.textLight}
                  multiline
                  numberOfLines={4}
                />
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
  favoriteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
  },
  favoriteCount: {
    fontSize: FONT_SIZES.md,
    fontWeight: 'bold',
    color: COLORS.text,
    marginLeft: SPACING.xs,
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
  questionList: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
  },
  questionCard: {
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
  questionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  categoryTag: {
    backgroundColor: COLORS.primary + '20',
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.sm,
  },
  categoryTagText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.primary,
    fontWeight: '500',
  },
  favoriteIcon: {
    padding: SPACING.xs,
  },
  questionText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
    lineHeight: 24,
    marginBottom: SPACING.md,
  },
  questionFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  difficultyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  difficultyDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: SPACING.xs,
  },
  difficultyText: {
    fontSize: FONT_SIZES.xs,
    color: COLORS.textLight,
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
  modalQuestion: {
    fontSize: FONT_SIZES.lg,
    color: COLORS.text,
    fontWeight: '500',
    lineHeight: 28,
    marginVertical: SPACING.md,
  },
  showAnswerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary + '20',
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.md,
  },
  showAnswerText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.primary,
    fontWeight: '500',
    marginLeft: SPACING.sm,
  },
  answerContainer: {
    backgroundColor: COLORS.background,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.lg,
  },
  answerLabel: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.textLight,
    marginBottom: SPACING.sm,
  },
  answerText: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
    lineHeight: 24,
  },
  practiceSection: {
    marginBottom: SPACING.lg,
  },
  practiceLabel: {
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
    fontWeight: '500',
    marginBottom: SPACING.sm,
  },
  practiceInput: {
    backgroundColor: COLORS.background,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    fontSize: FONT_SIZES.md,
    color: COLORS.text,
    textAlignVertical: 'top',
    minHeight: 120,
  },
});
