import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// 🔮 從你的代碼中提取的真實社區模擬數據
const INITIAL_TOPICS = [
  {
    id: 1,
    author: '紫羅蘭貓咪',
    avatar: '🌸',
    title: '今天抽到了命運之輪！',
    content: '感覺生活即將迎來轉機，最近一直很迷茫，這張牌給了我很大的信心。抽到這張牌的時候，我正在思考要不要換工作...',
    tags: ['塔羅分享', '命運之輪'],
    likes: 128,
    comments: 3,
    timeAgo: '2小時前',
    isLiked: false,
  },
  {
    id: 2,
    author: '情感探索者Lily',
    avatar: '🌺',
    title: '生成了3次"真愛畫像"，終於明白了自己的情感需求',
    content: '去年第一次生成時，我盯著畫像裡的"外形好看、浪漫"等特質不放。找對象只看外表，結果很快就分手了。今年生日時又生成了一次...',
    tags: ['真愛畫像', '情感'],
    likes: 482,
    comments: 15,
    timeAgo: '3小時前',
    isLiked: true,
  },
  {
    id: 3,
    author: '預言家小月',
    avatar: '🔮',
    title: '真愛畫像簡直是預言家！提前預測了我們的感情矛盾',
    content: '輸入生日後，真愛畫像說："你的理想型帶有天王星特質——興趣怪異，需要充足的自由空間，矛盾容易因為約束產生。"...',
    tags: ['真愛畫像', '情感'],
    likes: 391,
    comments: 8,
    timeAgo: '6小時前',
    isLiked: false,
  },
  {
    id: 4,
    author: '占星師小白',
    avatar: '✨',
    title: '太陽金牛+月亮雙魚的集合',
    content: '有沒有和我一樣配置的朋友？感覺這個組合既現實又浪漫，有時候會很矛盾呢～ 太陽金牛讓我很務實，追求穩定；但月亮雙魚又讓我...',
    tags: ['占星交流', '星盤配置'],
    likes: 167,
    comments: 24,
    timeAgo: '1天前',
    isLiked: false,
  }
];

const FILTERS = ['全部', '塔羅分享', '真愛畫像', '占星交流', '情感'];

export default function Community() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState('全部');
  const [topics, setTopics] = useState(INITIAL_TOPICS);

  const filteredTopics = topics.filter(topic => {
    if (activeFilter === '全部') return true;
    return topic.tags.includes(activeFilter);
  });

  const handleLike = (id) => {
    setTopics(topics.map(topic => {
      if (topic.id === id) {
        return {
          ...topic,
          isLiked: !topic.isLiked,
          likes: topic.isLiked ? topic.likes - 1 : topic.likes + 1
        };
      }
      return topic;
    }));
  };

  return (
    <View style={styles.container}>
      {/* 🌌 背景 */}
      <LinearGradient colors={['#1F1135', '#160925']} style={StyleSheet.absoluteFill} />

      <View style={styles.header}>
        <View>
          <Text style={styles.mainTitle}>塔羅社區</Text>
          <Text style={styles.subTitle}>在這裡分享你的占卜體驗</Text>
        </View>
        <Ionicons name="notifications-outline" size={28} color="#A899C0" />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* 🏷️ 橫向滑動標籤欄 */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          style={styles.filterContainer}
          contentContainerStyle={{ paddingHorizontal: 20, gap: 10 }}
        >
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <TouchableOpacity 
                key={filter} 
                activeOpacity={0.8}
                onPress={() => setActiveFilter(filter)}
              >
                <LinearGradient
                  colors={isActive ? ['#EC4899', '#A855F7'] : ['rgba(255,255,255,0.05)', 'rgba(255,255,255,0.05)']}
                  style={[styles.filterBtn, !isActive && styles.filterBtnInactive]}
                >
                  <Text style={[styles.filterText, isActive && styles.filterTextActive]}>{filter}</Text>
                </LinearGradient>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* 🔥 熱門話題橫幅 */}
        <View style={styles.hotTopicWrapper}>
          <LinearGradient colors={['rgba(245, 158, 11, 0.2)', 'rgba(249, 115, 22, 0.1)']} style={styles.hotTopicCard}>
            <Ionicons name="trending-up" size={20} color="#FBBF24" />
            <Text style={styles.hotTopicText}>本周熱門話題：水星逆行對塔羅占卜的影響</Text>
          </LinearGradient>
        </View>

        {/* 📝 帖子列表 */}
        <View style={styles.postsContainer}>
          {filteredTopics.map((topic) => (
            <TouchableOpacity key={topic.id} activeOpacity={0.7} style={styles.postCard}>
              {/* 作者信息 */}
              <View style={styles.authorRow}>
                <View style={styles.avatarBox}>
                  <Text style={styles.avatarEmoji}>{topic.avatar}</Text>
                </View>
                <View style={styles.authorInfo}>
                  <Text style={styles.authorName}>{topic.author}</Text>
                  <Text style={styles.timeText}>{topic.timeAgo}</Text>
                </View>
                <Ionicons name="ellipsis-horizontal" size={20} color="#666" />
              </View>

              {/* 帖子內容 */}
              <Text style={styles.postTitle}>{topic.title}</Text>
              <Text style={styles.postContent} numberOfLines={2}>{topic.content}</Text>

              {/* 標籤 */}
              <View style={styles.tagsRow}>
                {topic.tags.map(tag => (
                  <View key={tag} style={styles.tagBadge}>
                    <Text style={styles.tagText}>#{tag}</Text>
                  </View>
                ))}
              </View>

              {/* 互動按鈕 */}
              <View style={styles.actionsRow}>
                <TouchableOpacity style={styles.actionBtn} onPress={() => handleLike(topic.id)}>
                  <Ionicons name={topic.isLiked ? "heart" : "heart-outline"} size={20} color={topic.isLiked ? "#F472B6" : "#A899C0"} />
                  <Text style={[styles.actionText, topic.isLiked && { color: '#F472B6' }]}>{topic.likes}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionBtn}>
                  <Ionicons name="chatbubble-outline" size={18} color="#A899C0" />
                  <Text style={styles.actionText}>{topic.comments}</Text>
                </TouchableOpacity>
                <View style={{ flex: 1 }} />
                <TouchableOpacity style={styles.actionBtn}>
                  <Ionicons name="share-social-outline" size={20} color="#A899C0" />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* ✍️ 懸浮發帖按鈕 */}
      <TouchableOpacity activeOpacity={0.9} style={styles.fabBtn} onPress={() => router.push('/createPost')}>
        <LinearGradient colors={['#EC4899', '#A855F7']} style={styles.fabGradient}>
          <Ionicons name="sparkles" size={24} color="#FFF" />
        </LinearGradient>
      </TouchableOpacity>

      {/* 📱 底部導航欄 */}
      <View style={styles.tabBar}>
        <TouchableOpacity style={styles.tabItem} onPress={() => router.replace('/profile')}>
          <Ionicons name="home-outline" size={24} color="#666" />
          <Text style={styles.tabText}>首頁</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem}>
          <Ionicons name="people" size={24} color="#F472B6" />
          <Text style={[styles.tabText, { color: '#F472B6' }]}>社區</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem} onPress={() => alert('即將前往：我的')}>
          <Ionicons name="person-outline" size={24} color="#666" />
          <Text style={styles.tabText}>我的</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1A0B2E' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 60, paddingHorizontal: 20, paddingBottom: 15 },
  mainTitle: { color: '#FDE047', fontSize: 28, fontWeight: 'bold', marginBottom: 4 },
  subTitle: { color: '#A899C0', fontSize: 14 },
  
  scrollContent: { paddingBottom: 100 },
  
  filterContainer: { paddingVertical: 10, flexGrow: 0 },
  filterBtn: { paddingHorizontal: 18, paddingVertical: 8, borderRadius: 20 },
  filterBtnInactive: { borderWidth: 1, borderColor: 'rgba(168, 85, 247, 0.3)' },
  filterText: { color: '#D8B4FE', fontSize: 14 },
  filterTextActive: { color: '#FFF', fontWeight: 'bold' },

  hotTopicWrapper: { paddingHorizontal: 20, marginVertical: 15 },
  hotTopicCard: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 12, borderWidth: 1, borderColor: 'rgba(245, 158, 11, 0.3)' },
  hotTopicText: { color: '#FCD34D', fontSize: 13, marginLeft: 8 },

  postsContainer: { paddingHorizontal: 20, gap: 15 },
  postCard: { backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: 20, padding: 20, borderWidth: 1, borderColor: 'rgba(168, 85, 247, 0.2)' },
  authorRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  avatarBox: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(168, 85, 247, 0.2)', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  avatarEmoji: { fontSize: 20 },
  authorInfo: { flex: 1 },
  authorName: { color: '#FFF', fontSize: 15, fontWeight: 'bold' },
  timeText: { color: '#A899C0', fontSize: 12, marginTop: 2 },
  
  postTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
  postContent: { color: '#D8B4FE', fontSize: 14, lineHeight: 22, opacity: 0.8, marginBottom: 12 },
  
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 15 },
  tagBadge: { backgroundColor: 'rgba(168, 85, 247, 0.15)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  tagText: { color: '#D8B4FE', fontSize: 12 },

  actionsRow: { flexDirection: 'row', alignItems: 'center', gap: 20 },
  actionBtn: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  actionText: { color: '#A899C0', fontSize: 13 },

  fabBtn: { position: 'absolute', right: 20, bottom: 110, shadowColor: '#EC4899', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.5, shadowRadius: 10 },
  fabGradient: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center' },

  tabBar: { flexDirection: 'row', height: 85, backgroundColor: 'rgba(15, 15, 26, 0.95)', borderTopWidth: 1, borderTopColor: '#222', paddingBottom: 20, position: 'absolute', bottom: 0, width: '100%' },
  tabItem: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 10 },
  tabText: { fontSize: 12, marginTop: 4, fontWeight: '500' }
});