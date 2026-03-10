import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const MOCK_MY_POSTS = [
  {
    id: 1,
    title: '今天抽到了命运之轮！',
    content: '感觉生活即将迎来转机，最近一直很迷茫，这张牌给了我很大的信心。',
    tags: ['塔罗分享', '命运之轮'],
    likes: 128,
    comments: 15,
    timeAgo: '2小时前',
  },
  {
    id: 2,
    title: '关于真爱画像的一点心得',
    content: '之前一直觉得自己喜欢阳光男孩，结果画像出来是温柔体贴型，仔细想想确实更适合我...',
    tags: ['真爱画像', '情感'],
    likes: 45,
    comments: 8,
    timeAgo: '3天前',
  },
  {
    id: 3,
    title: '求问这组牌阵怎么解？',
    content: '过去是愚者逆位，现在是宝剑三，未来是圣杯十。这是在暗示我必须放下过去的伤痛吗？',
    tags: ['牌阵探讨'],
    likes: 32,
    comments: 24,
    timeAgo: '1周前',
  }
];

export default function MyPosts() {
  const router = useRouter();
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setPosts(MOCK_MY_POSTS);
      setIsLoading(false);
    }, 800);
  }, []);

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#1F1135', '#160925']} style={StyleSheet.absoluteFill} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>我的发帖记录</Text>
        <View style={{ width: 40 }} />
      </View>

      {isLoading ? (
        <View style={styles.centerBox}>
          <ActivityIndicator size="large" color="#F472B6" />
          <Text style={{ color: '#A899C0', marginTop: 10 }}>正在加载星际数据...</Text>
        </View>
      ) : posts.length === 0 ? (
        <View style={styles.centerBox}>
          <Ionicons name="document-text-outline" size={60} color="#4C1D95" />
          <Text style={{ color: '#A899C0', marginTop: 10 }}>你还没有发布过内容哦</Text>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <Text style={styles.countText}>共发布了 {posts.length} 篇内容</Text>
          
          {posts.map((post) => (
            <TouchableOpacity key={post.id} style={styles.postCard} activeOpacity={0.7}>
              <View style={styles.postHeader}>
                <Text style={styles.timeText}>{post.timeAgo}</Text>
                <TouchableOpacity>
                  <Ionicons name="ellipsis-horizontal" size={20} color="#666" />
                </TouchableOpacity>
              </View>
              
              <Text style={styles.postTitle}>{post.title}</Text>
              <Text style={styles.postContent} numberOfLines={2}>{post.content}</Text>
              
              <View style={styles.tagsRow}>
                {post.tags.map(tag => (
                  <View key={tag} style={styles.tagBadge}>
                    <Text style={styles.tagText}>#{tag}</Text>
                  </View>
                ))}
              </View>
              
              <View style={styles.actionsRow}>
                <View style={styles.actionItem}>
                  <Ionicons name="heart-outline" size={18} color="#A899C0" />
                  <Text style={styles.actionText}>{post.likes}</Text>
                </View>
                <View style={styles.actionItem}>
                  <Ionicons name="chatbubble-outline" size={18} color="#A899C0" />
                  <Text style={styles.actionText}>{post.comments}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1A0B2E' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 60, paddingHorizontal: 20, paddingBottom: 20 },
  backBtn: { padding: 8, backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 12 },
  headerTitle: { color: '#FFF', fontSize: 20, fontWeight: 'bold' },
  
  centerBox: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  countText: { color: '#D8B4FE', fontSize: 14, marginBottom: 15, marginLeft: 5 },

  postCard: { backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: 20, padding: 20, marginBottom: 15, borderWidth: 1, borderColor: 'rgba(168, 85, 247, 0.2)' },
  postHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  timeText: { color: '#A899C0', fontSize: 12 },
  postTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
  postContent: { color: '#D8B4FE', fontSize: 14, lineHeight: 22, opacity: 0.8, marginBottom: 15 },
  
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 15 },
  tagBadge: { backgroundColor: 'rgba(168, 85, 247, 0.15)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  tagText: { color: '#D8B4FE', fontSize: 12 },

  actionsRow: { flexDirection: 'row', alignItems: 'center', gap: 20, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)', paddingTop: 15 },
  actionItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  actionText: { color: '#A899C0', fontSize: 13 },
});