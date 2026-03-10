import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// 这是你原本写好的牌阵数据，我原封不动地搬过来了
const spreads = [
  { id: 'single', name: '单卡牌阵', description: '快速洞察你的当前状况', cardCount: 1, positions: [{ x: 0, y: 0, rotation: 0 }] },
  { id: 'three', name: '三卡牌阵', description: '过去、现在、未来指引', cardCount: 3, positions: [{ x: -120, y: 0, rotation: -5 }, { x: 0, y: 0, rotation: 0 }, { x: 120, y: 0, rotation: 5 }] },
  { id: 'twoChoice', name: '二择一牌阵', description: '比较两种不同的道路', cardCount: 2, positions: [{ x: -80, y: 0, rotation: -8 }, { x: 80, y: 0, rotation: 8 }] },
  { id: 'pentagram', name: '五芒星牌阵', description: '全面洞察的五角星阵', cardCount: 5, positions: [{ x: 0, y: -100, rotation: 0 }, { x: 95, y: -31, rotation: 72 }, { x: 59, y: 81, rotation: 144 }, { x: -59, y: 81, rotation: -144 }, { x: -95, y: -31, rotation: -72 }] },
  { id: 'pastLife', name: '前世今生牌阵', description: '探索因果业力连接', cardCount: 4, positions: [{ x: -80, y: -40, rotation: -10 }, { x: 80, y: -40, rotation: 10 }, { x: -80, y: 40, rotation: -10 }, { x: 80, y: 40, rotation: 10 }] },
  { id: 'yesNo', name: '是否牌阵', description: '明确回答你的问题', cardCount: 1, positions: [{ x: 0, y: 0, rotation: 0 }] },
  { id: 'interpersonal', name: '人际关系牌阵', description: '理解关系动态', cardCount: 3, positions: [{ x: -100, y: 0, rotation: -15 }, { x: 0, y: -50, rotation: 0 }, { x: 100, y: 0, rotation: 15 }] },
  { id: 'futureLover', name: '未来恋人牌阵', description: '洞察浪漫命运', cardCount: 5, positions: [{ x: 0, y: -80, rotation: 0 }, { x: -90, y: 0, rotation: -10 }, { x: 90, y: 0, rotation: 10 }, { x: -60, y: 80, rotation: -5 }, { x: 60, y: 80, rotation: 5 }] },
  { id: 'venus', name: '维纳斯牌阵', description: '爱与美在你生命中', cardCount: 6, positions: [{ x: -100, y: -60, rotation: -10 }, { x: 0, y: -60, rotation: 0 }, { x: 100, y: -60, rotation: 10 }, { x: -100, y: 60, rotation: -10 }, { x: 0, y: 60, rotation: 0 }, { x: 100, y: 60, rotation: 10 }] },
  { id: 'jobInterview', name: '面试牌阵', description: '职业机会指引', cardCount: 4, positions: [{ x: -70, y: -50, rotation: -8 }, { x: 70, y: -50, rotation: 8 }, { x: -70, y: 50, rotation: -8 }, { x: 70, y: 50, rotation: 8 }] },
];

export default function SpreadSelection() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* 顶部导航与标题 */}
      <View style={styles.header}>
        {/* 返回按钮：点击后调用 router.back() 返回上一页 */}
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#D8B4FE" />
          <Text style={styles.backText}>返回</Text>
        </TouchableOpacity>
        
        <Text style={styles.title}>选择你的牌阵</Text>
        <Text style={styles.subtitle}>选择一个牌阵开始你的解读</Text>
      </View>

      {/* 牌阵列表 (使用 ScrollView 让超出屏幕的内容可以滑动) */}
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false} // 隐藏右侧滚动条
      >
        {spreads.map((spread) => (
          <TouchableOpacity 
            key={spread.id} 
            activeOpacity={0.7}
            onPress={() => {
              // 点击牌阵后，跳转到抽牌页，并把牌阵的信息（比如要抽几张牌）传递过去！
              router.push({ pathname: '/cardReading', params: { spreadId: spread.id } });
            }}
          >
            <LinearGradient 
              colors={['rgba(168,85,247,0.15)', 'rgba(99,102,241,0.15)']} 
              style={styles.card}
            >
              <View style={styles.cardInfo}>
                <View style={styles.titleRow}>
                  {/* 小黄点装饰 */}
                  <View style={styles.yellowDot} />
                  <Text style={styles.cardTitle}>{spread.name}</Text>
                </View>
                <Text style={styles.cardDesc}>{spread.description}</Text>
              </View>

              {/* 牌数角标 */}
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{spread.cardCount} 张牌</Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F1A', // 保持和主页一样的星空暗色
  },
  header: {
    paddingTop: 60, // 给手机顶部刘海留出空间
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  backText: {
    color: '#D8B4FE',
    fontSize: 16,
    marginLeft: 4,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FDE047',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#E9D5FF',
    opacity: 0.8,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40, // 底部留白，防止最后一张卡片被挡住
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(192,132,252,0.3)', // 紫色描边
  },
  cardInfo: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  yellowDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FDE047',
    marginRight: 8,
    shadowColor: '#FDE047',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 5,
  },
  cardTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  cardDesc: {
    color: '#E9D5FF',
    fontSize: 13,
    opacity: 0.7,
  },
  badge: {
    backgroundColor: 'rgba(168,85,247,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeText: {
    color: '#D8B4FE',
    fontSize: 12,
    fontWeight: '500',
  },
});