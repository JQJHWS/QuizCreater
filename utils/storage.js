import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  USER_INFO: '@quiz_user_info',
  FAVORITES: '@quiz_favorites',
  STUDY_PROGRESS: '@quiz_study_progress',
  PRACTICE_HISTORY: '@quiz_practice_history',
  SETTINGS: '@quiz_settings',
};

export const Storage = {
  async saveUserInfo(userInfo) {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.USER_INFO, JSON.stringify(userInfo));
      return true;
    } catch (error) {
      console.error('保存用户信息失败:', error);
      return false;
    }
  },

  async getUserInfo() {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.USER_INFO);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('获取用户信息失败:', error);
      return null;
    }
  },

  async addFavorite(question) {
    try {
      const favorites = await this.getFavorites();
      const exists = favorites.find(f => f.id === question.id);
      if (!exists) {
        favorites.push(question);
        await AsyncStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
      }
      return true;
    } catch (error) {
      console.error('添加收藏失败:', error);
      return false;
    }
  },

  async removeFavorite(questionId) {
    try {
      const favorites = await this.getFavorites();
      const newFavorites = favorites.filter(f => f.id !== questionId);
      await AsyncStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(newFavorites));
      return true;
    } catch (error) {
      console.error('移除收藏失败:', error);
      return false;
    }
  },

  async getFavorites() {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.FAVORITES);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('获取收藏失败:', error);
      return [];
    }
  },

  async isFavorite(questionId) {
    try {
      const favorites = await this.getFavorites();
      return favorites.some(f => f.id === questionId);
    } catch (error) {
      console.error('检查收藏状态失败:', error);
      return false;
    }
  },

  async updateStudyProgress(category, progress) {
    try {
      const studyProgress = await this.getStudyProgress();
      studyProgress[category] = progress;
      await AsyncStorage.setItem(STORAGE_KEYS.STUDY_PROGRESS, JSON.stringify(studyProgress));
      return true;
    } catch (error) {
      console.error('更新学习进度失败:', error);
      return false;
    }
  },

  async getStudyProgress() {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.STUDY_PROGRESS);
      return data ? JSON.parse(data) : {};
    } catch (error) {
      console.error('获取学习进度失败:', error);
      return {};
    }
  },

  async addPracticeHistory(record) {
    try {
      const history = await this.getPracticeHistory();
      history.unshift(record);
      await AsyncStorage.setItem(STORAGE_KEYS.PRACTICE_HISTORY, JSON.stringify(history));
      return true;
    } catch (error) {
      console.error('添加练习记录失败:', error);
      return false;
    }
  },

  async getPracticeHistory() {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.PRACTICE_HISTORY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('获取练习记录失败:', error);
      return [];
    }
  },

  async saveSettings(settings) {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
      return true;
    } catch (error) {
      console.error('保存设置失败:', error);
      return false;
    }
  },

  async getSettings() {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.SETTINGS);
      return data ? JSON.parse(data) : {
        selectedMajor: '计算机科学与技术',
        studyReminder: true,
        reminderTime: '09:00',
      };
    } catch (error) {
      console.error('获取设置失败:', error);
      return null;
    }
  },

  async clearAll() {
    try {
      await AsyncStorage.multiRemove(Object.values(STORAGE_KEYS));
      return true;
    } catch (error) {
      console.error('清除数据失败:', error);
      return false;
    }
  },
};
