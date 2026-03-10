import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withTiming
} from 'react-native-reanimated';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const ZODIAC_SYMBOLS = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];

export default function TrueLoveResult() {
  const router = useRouter();
  // 獲取從表單頁傳來的參數（可選）
  const params = useLocalSearchParams(); 

  const [step, setStep] = useState('loading'); // 'loading' | 'result'
  const [progress, setProgress] = useState(0);
  const [loadingMsg, setLoadingMsg] = useState('正在連接宇宙能量...');

  // 動畫控制
  const rotation = useSharedValue(0);
  const pulse = useSharedValue(1);

  useEffect(() => {
    // 啟動星盤旋轉動畫
    rotation.value = withRepeat(
      withTiming(360, { duration: 15000, easing: Easing.linear }),
      -1, false
    );
    // 啟動中心愛心呼吸動畫
    pulse.value = withRepeat(
      withSequence(
        withTiming(1.2, { duration: 1000 }),
        withTiming(1, { duration: 1000 })
      ), -1, true
    );

    // 模擬加載進度和文案切換
    const messages = ['解析星圖排列...', '計算占星位置...', '描繪靈魂肖像...', '揭示真愛面容...'];
    let msgIndex = 0;
    
    const msgInterval = setInterval(() => {
      if (msgIndex < messages.length) {
        setLoadingMsg(messages[msgIndex]);
        msgIndex++;
      }
    }, 1500);

    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          clearInterval(msgInterval);
          setTimeout(() => setStep('result'), 500); // 加載滿後跳轉結果
          return 100;
        }
        return prev + 2; // 控制加載速度
      });
    }, 100);

    return () => {
      clearInterval(progressInterval);
      clearInterval(msgInterval);
    };
  }, []);

  const animatedRingStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }]
  }));

  const animatedPulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }]
  }));

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>真愛畫像</Text>
        <View style={{ width: 24 }} />
      </View>

      {step === 'loading' ? (
        // 🔮 狀態 1：星盤旋轉加載中
        <View style={styles.loadingContainer}>
          {/* 星盤 UI */}
          <View style={styles.wheelWrapper}>
            <Animated.View style={[styles.outerRing, animatedRingStyle]}>
              {ZODIAC_SYMBOLS.map((symbol, index) => {
                const angle = (index * 30) * (Math.PI / 180);
                const radius = 110;
                const x = radius * Math.cos(angle);
                const y = radius * Math.sin(angle);
                
                return (
                  <View key={index} style={[styles.symbolContainer, { transform: [{ translateX: x }, { translateY: y }] }]}>
                    <Text style={[styles.symbolText, { transform: [{ rotate: `${-index * 30}deg` }] }]}>
                      {symbol}
                    </Text>
                  </View>
                );
              })}
            </Animated.View>
            
            <Animated.View style={[styles.centerHeart, animatedPulseStyle]}>
              <Ionicons name="heart" size={40} color="#F472B6" />
            </Animated.View>
          </View>

          <Text style={styles.loadingMsg}>{loadingMsg}</Text>

          {/* 進度條 */}
          <View style={styles.progressTrack}>
            <LinearGradient 
              colors={['#A855F7', '#EC4899']} 
              style={[styles.progressFill, { width: `${progress}%` }]} 
              start={{x: 0, y: 0}} end={{x: 1, y: 0}}
            />
          </View>
          <Text style={styles.progressText}>{progress}%</Text>
        </View>
      ) : (
        // 🔮 狀態 2：生成結果頁
        <ScrollView contentContainerStyle={styles.resultContainer} showsVerticalScrollIndicator={false}>
          {/* 拍立得相框 */}
          <View style={styles.polaroidFrame}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1618008797651-3eb256213400?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800' }} 
              style={styles.portraitImg} 
            />
            {/* 星座標籤 */}
            <View style={styles.zodiacTags}>
              <View style={styles.zTag}><Text style={styles.zEmoji}>♊</Text></View>
              <View style={styles.zTag}><Text style={styles.zEmoji}>♍</Text></View>
              <View style={styles.zTag}><Text style={styles.zEmoji}>♎</Text></View>
            </View>
          </View>

          {/* 星座解析卡片 */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Ionicons name="sparkles" size={20} color="#A855F7" />
              <Text style={styles.cardTitle}>星座解析</Text>
            </View>
            <View style={styles.cardRow}>
              <Text style={styles.cardIcon}>♊</Text>
              <View>
                <Text style={styles.rowTitle}>太陽星座：雙子座</Text>
                <Text style={styles.rowDesc}>代表核心性格與生命力</Text>
              </View>
            </View>
            <View style={styles.cardRow}>
              <Text style={styles.cardIcon}>♍</Text>
              <View>
                <Text style={styles.rowTitle}>月亮星座：處女座</Text>
                <Text style={styles.rowDesc}>代表情感需求與內在情緒</Text>
              </View>
            </View>
            <View style={styles.cardRow}>
              <Text style={styles.cardIcon}>♎</Text>
              <View>
                <Text style={styles.rowTitle}>上升星座：天秤座</Text>
                <Text style={styles.rowDesc}>代表外在形象與第一印象</Text>
              </View>
            </View>
          </View>

          {/* 特質卡片 */}
          <View style={styles.traitCard}>
            <View style={styles.traitHeader}>
              <Text style={styles.traitTitle}>溫柔之魂</Text>
              <View style={styles.matchBadge}>
                <Text style={styles.matchText}>86% 匹配</Text>
              </View>
            </View>
            <Text style={styles.traitDesc}>擁有溫柔的心靈和關懷的精神</Text>

            <View style={styles.qualitiesBox}>
              <Text style={styles.boxTitle}>關鍵特質</Text>
              {['深具同理心和理解力', '重視情感聯結', '在需要時給予支持', '帶來歡樂和笑聲'].map((item, i) => (
                <View key={i} style={styles.listItem}>
                  <Ionicons name="star" size={12} color="#F472B6" />
                  <Text style={styles.listText}>{item}</Text>
                </View>
              ))}
            </View>

            <View style={styles.infoGrid}>
              <View style={styles.infoBox}>
                <Text style={styles.boxTitle}>相遇地點</Text>
                <Text style={styles.infoText}>通過共同的朋友</Text>
              </View>
              <View style={styles.infoBox}>
                <Text style={styles.boxTitle}>預期時間</Text>
                <Text style={styles.infoText}>6個月內</Text>
              </View>
            </View>
          </View>

          <TouchableOpacity style={styles.homeBtn} onPress={() => router.replace('/')}>
             <Text style={styles.homeBtnText}>返回首頁</Text>
          </TouchableOpacity>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1A0B2E' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 60, paddingHorizontal: 20, paddingBottom: 20 },
  headerTitle: { color: '#F472B6', fontSize: 20, fontWeight: 'bold' },

  // --- 加載頁樣式 ---
  loadingContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  wheelWrapper: { width: 260, height: 260, alignItems: 'center', justifyContent: 'center', marginBottom: 40 },
  outerRing: { width: 260, height: 260, borderRadius: 130, borderWidth: 2, borderColor: 'rgba(168, 85, 247, 0.4)', position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  symbolContainer: { position: 'absolute', width: 30, height: 30, alignItems: 'center', justifyContent: 'center' },
  symbolText: { color: '#D8B4FE', fontSize: 20 },
  centerHeart: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(244, 114, 182, 0.1)', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: 'rgba(244, 114, 182, 0.3)' },
  loadingMsg: { color: '#F9A8D4', fontSize: 16, marginBottom: 20, letterSpacing: 2 },
  progressTrack: { width: '70%', height: 6, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 3, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 3 },
  progressText: { color: '#D8B4FE', marginTop: 10, fontSize: 14 },

  // --- 結果頁樣式 ---
  resultContainer: { paddingHorizontal: 20, paddingBottom: 60 },
  polaroidFrame: { backgroundColor: '#E2E8F0', padding: 12, borderRadius: 16, alignSelf: 'center', width: SCREEN_WIDTH * 0.75, marginBottom: 24, shadowColor: '#A855F7', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.3, shadowRadius: 20 },
  portraitImg: { width: '100%', height: SCREEN_WIDTH * 0.75 * 1.1, borderRadius: 12, backgroundColor: '#CCC' },
  zodiacTags: { flexDirection: 'row', justifyContent: 'center', gap: 15, marginTop: 12 },
  zTag: { backgroundColor: '#F8FAFC', width: 36, height: 36, borderRadius: 8, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1 },
  zEmoji: { fontSize: 18, color: '#6B21A8' },

  card: { backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: 16, padding: 20, marginBottom: 20, borderWidth: 1, borderColor: 'rgba(168, 85, 247, 0.2)' },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 15, gap: 8 },
  cardTitle: { color: '#E9D5FF', fontSize: 16, fontWeight: 'bold' },
  cardRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12, gap: 15 },
  cardIcon: { fontSize: 24 },
  rowTitle: { color: '#FFF', fontSize: 15, marginBottom: 2 },
  rowDesc: { color: '#A899C0', fontSize: 12 },

  traitCard: { backgroundColor: 'rgba(236, 72, 153, 0.1)', borderRadius: 16, padding: 20, borderWidth: 1, borderColor: 'rgba(244, 114, 182, 0.3)', marginBottom: 30 },
  traitHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  traitTitle: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  matchBadge: { backgroundColor: 'rgba(255, 255, 255, 0.2)', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12 },
  matchText: { color: '#FFF', fontSize: 12, fontWeight: 'bold' },
  traitDesc: { color: '#F9A8D4', fontSize: 14, marginBottom: 20 },

  qualitiesBox: { backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: 12, padding: 15, marginBottom: 15 },
  boxTitle: { color: '#F472B6', fontSize: 14, marginBottom: 10, fontWeight: 'bold' },
  listItem: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  listText: { color: '#E9D5FF', fontSize: 14 },

  infoGrid: { flexDirection: 'row', gap: 15 },
  infoBox: { flex: 1, backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: 12, padding: 15 },
  infoText: { color: '#FFF', fontSize: 15, fontWeight: '500' },

  homeBtn: { backgroundColor: '#8B5CF6', paddingVertical: 16, borderRadius: 30, alignItems: 'center' },
  homeBtnText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' }
});