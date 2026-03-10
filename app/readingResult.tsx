import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, {
    interpolate,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withTiming
} from 'react-native-reanimated';

import { CardImages } from '../cardDictionary';
// 🔮 引入你写的神仙解析函数和牌库
import { getTarotReading, tarotDeck } from '../utils/tarotData';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// 补齐牌阵定义，用于传给你的 getTarotReading 函数
const SPREADS = {
  single: { id: 'single', name: '单卡牌阵', cardCount: 1, positions: [] },
  three: { id: 'three', name: '三卡牌阵', cardCount: 3, positions: [] },
  twoChoice: { id: 'twoChoice', name: '二择一牌阵', cardCount: 2, positions: [] },
  pentagram: { id: 'pentagram', name: '五芒星牌阵', cardCount: 5, positions: [] },
  venus: { id: 'venus', name: '维纳斯牌阵', cardCount: 6, positions: [] },
};

export default function ReadingResult() {
  const router = useRouter();
  const { pickedCards, spreadId } = useLocalSearchParams();
  const currentSpread = SPREADS[spreadId || 'single'] || SPREADS.single;
  
  const cardIndexes = pickedCards ? pickedCards.split(',').map(Number) : [];
  
  // 🔮 状态管理：保存抽到的牌和它们的【正逆位】状态
  const [drawnCards, setDrawnCards] = useState([]);
  const [flippedCount, setFlippedCount] = useState(0);
  
  useEffect(() => {
    // 页面加载时，为每张牌随机分配正位或逆位 (50% 概率)
    if (cardIndexes.length > 0 && drawnCards.length === 0) {
      const cardsWithOrientation = cardIndexes.map(idx => ({
        card: tarotDeck[idx],
        isReversed: Math.random() > 0.5 
      }));
      setDrawnCards(cardsWithOrientation);
    }
  }, []);

  const allFlipped = flippedCount === cardIndexes.length && cardIndexes.length > 0;

  // 🔮 当所有牌翻开后，调用你的函数生成万字解析
  const finalReadingText = allFlipped 
    ? getTarotReading(currentSpread, drawnCards, "我想知道接下来的运势指引") 
    : "";

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={28} color="#FDE047" />
        </TouchableOpacity>
        <Text style={styles.title}>命运的启示</Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView style={styles.content} contentContainerStyle={{ paddingBottom: 120 }}>
        
        {!allFlipped && drawnCards.length > 0 && (
          <Text style={styles.hintText}>请依次点击，翻开所有命运之牌</Text>
        )}

        {/* 卡牌阵列 */}
        <View style={styles.resultGrid}>
          {drawnCards.map((item, i) => (
            <FlipCard 
              key={i} 
              index={i} 
              cardInfo={item.card} 
              isReversed={item.isReversed} // 传入正逆位状态
              showText={allFlipped} 
              onFlip={() => setFlippedCount(prev => prev + 1)}
            />
          ))}
        </View>

        {/* 🔮 终极解析展示区：你的文案在这里呈现！ */}
        {allFlipped && (
          <Animated.View style={styles.summaryBox}>
            <Text style={styles.summaryTitle}>✦ 深度牌阵解析 ✦</Text>
            {/* 保留原本换行格式的超长文本组件 */}
            <Text style={styles.longReadingText}>
              {finalReadingText}
            </Text>
          </Animated.View>
        )}
      </ScrollView>

      {/* 底部按钮悬浮 */}
      {allFlipped && (
        <View style={styles.bottomBtnContainer}>
          <TouchableOpacity style={styles.homeBtn} onPress={() => router.replace('/')}>
            <Text style={styles.homeBtnText}>完成并保存占卜</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

// 🔮 翻牌子组件
function FlipCard({ cardInfo, isReversed, showText, onFlip }) {
  if (!cardInfo) return null;

  const [isFlipped, setIsFlipped] = useState(false);
  const spin = useSharedValue(0);
  const textOpacity = useSharedValue(0);

  useEffect(() => {
    if (showText) {
      textOpacity.value = withTiming(1, { duration: 1200 }); 
    }
  }, [showText]);

  const handleFlip = () => {
    if (isFlipped) return; 
    setIsFlipped(true);
    spin.value = withSpring(1, { damping: 15, stiffness: 60 });
    onFlip(); 
  };

  const backAnimatedStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(spin.value, [0, 1], [0, 180]);
    return { transform: [{ rotateY: `${rotateY}deg` }] };
  });

  const frontAnimatedStyle = useAnimatedStyle(() => {
    const rotateY = interpolate(spin.value, [0, 1], [180, 360]);
    return { transform: [{ rotateY: `${rotateY}deg` }] };
  });

  const textAnimatedStyle = useAnimatedStyle(() => {
    return { opacity: textOpacity.value };
  });

  // 🔮 之前的翻译官函数（保留）
  const getCardImageKey = (id) => {
    if (!id) return 'card_back';
    if (id.startsWith('major-')) {
      const num = parseInt(id.split('-')[1], 10);
      return `major_${num.toString().padStart(2, '0')}`;
    }
    const parts = id.split('-');
    if (parts.length === 2) {
      const suit = parts[0];
      const rank = parts[1];
      let numStr = '';
      if (rank === 'ace') numStr = '01';
      else if (rank === 'page') numStr = '11';
      else if (rank === 'knight') numStr = '12';
      else if (rank === 'queen') numStr = '13';
      else if (rank === 'king') numStr = '14';
      else numStr = parseInt(rank, 10).toString().padStart(2, '0');
      return `${suit}_${numStr}`;
    }
    return 'card_back';
  };

  const imageKey = getCardImageKey(cardInfo.id);
  const frontImage = CardImages[imageKey] || CardImages['card_back'];

  return (
    <TouchableOpacity activeOpacity={1} onPress={handleFlip} style={styles.cardContainer}>
      <View style={styles.cardBase}>
        <Animated.View style={[styles.cardAbsolute, backAnimatedStyle]}>
          <Image source={CardImages['card_back']} style={styles.cardImg} />
        </Animated.View>

        <Animated.View style={[styles.cardAbsolute, frontAnimatedStyle]}>
          <Image 
            source={frontImage} 
            // 🔮 逆位图像翻转：如果抽到逆位，图片直接倒过来！
            style={[styles.cardImg, { transform: [{ rotate: isReversed ? '180deg' : '0deg' }] }]} 
          />
        </Animated.View>
      </View>
      
      <Animated.View style={[styles.textContainer, textAnimatedStyle]}>
        <Text style={styles.cardName}>{cardInfo.name_cn} {isReversed ? '(逆位)' : ''}</Text>
        <Text style={styles.meaningText} numberOfLines={2}>
          {isReversed ? cardInfo.reversedMeaning : cardInfo.uprightMeaning}
        </Text>
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#050505', paddingHorizontal: 20 },
  header: { paddingTop: 60, paddingBottom: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { color: '#FDE047', fontSize: 20, fontWeight: 'bold', letterSpacing: 2 },
  content: { flex: 1 },
  hintText: { color: '#888', textAlign: 'center', marginBottom: 20, fontSize: 14, letterSpacing: 1 },
  resultGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 20 },
  cardContainer: { width: SCREEN_WIDTH * 0.4, alignItems: 'center', marginBottom: 15 },
  cardBase: { width: '100%', height: SCREEN_WIDTH * 0.4 * 1.66 }, 
  cardAbsolute: { 
    position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
    backfaceVisibility: 'hidden' 
  }, 
  cardImg: { width: '100%', height: '100%', borderRadius: 12, borderWidth: 1, borderColor: '#333' }, 
  textContainer: { alignItems: 'center', width: '100%', marginTop: 12 }, 
  cardName: { color: '#FDE047', fontWeight: 'bold', fontSize: 16, marginBottom: 4 },
  meaningText: { color: '#BBB', fontSize: 12, textAlign: 'center', lineHeight: 18 },
  
  // 🔮 深度解析区域的绝美排版样式
  summaryBox: { 
    marginTop: 20, 
    padding: 24, 
    backgroundColor: '#111', 
    borderRadius: 16, 
    borderWidth: 1, 
    borderColor: '#333',
    shadowColor: '#FDE047',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  summaryTitle: { color: '#FDE047', fontSize: 20, fontWeight: 'bold', marginBottom: 20, textAlign: 'center', letterSpacing: 2 },
  longReadingText: { color: '#DDD', fontSize: 15, lineHeight: 28, textAlign: 'justify' }, // 长文案排版优化
  
  bottomBtnContainer: { position: 'absolute', bottom: 40, left: 20, right: 20 },
  homeBtn: { backgroundColor: '#FDE047', paddingVertical: 18, borderRadius: 35, alignItems: 'center', shadowColor: '#FDE047', shadowOpacity: 0.3, shadowRadius: 8 },
  homeBtnText: { color: '#000', fontWeight: 'bold', fontSize: 18, letterSpacing: 1 }
});