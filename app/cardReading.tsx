import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import Animated, {
    Extrapolate,
    interpolate,
    runOnJS,
    useAnimatedScrollHandler,
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withSpring,
} from 'react-native-reanimated';

import { CardImages } from '../cardDictionary';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// --- 锁定参数 ---
const CARD_W = SCREEN_WIDTH * 0.45; 
const CARD_H = CARD_W * 1.66;
const ITEM_SIZE = 42;               
const RADIUS = SCREEN_WIDTH * 1.2;  

const SPREADS = {
  single: { id: 'single', name: '单卡牌阵', count: 1 },
  three: { id: 'three', name: '三卡牌阵', count: 3 },
  twoChoice: { id: 'twoChoice', name: '二择一牌阵', count: 2 },
  pentagram: { id: 'pentagram', name: '五芒星牌阵', count: 5 },
  venus: { id: 'venus', name: '维纳斯牌阵', count: 6 },
};
// 基于屏幕比例的阵位坐标 (x: 屏幕宽百分比, y: 屏幕高百分比)
const SLOT_POSITIONS = {
  single: [{ x: 0.5, y: 0.45 }],
  three: [
    { x: 0.2, y: 0.45 }, // 过去
    { x: 0.5, y: 0.45 }, // 现在
    { x: 0.8, y: 0.45 }, // 未来
  ],
  // ... 其他牌阵坐标可以后续扩充
};

const triggerHaptic = () => {
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
};

const FlyingCard = ({ targetX, targetY, delay }) => {
  const progress = useSharedValue(0); 

  useEffect(() => {
    // 🔮 修复点 1: 移除 setTimeout，直接使用 delay 动画启动
    // 🔮 修复点 2: 确保动画在 native 驱动下平滑开启
    progress.value = withDelay(
      delay,
      withSpring(1, { damping: 15, stiffness: 80 })
    );
  }, [delay, progress]);

  const animatedStyle = useAnimatedStyle(() => {
    // 🔮 修复点 3: 确保所有变量（SCREEN_WIDTH等）在 style 计算中有效
    const translateX = interpolate(progress.value, [0, 1], [0, targetX - SCREEN_WIDTH / 2]);
    const translateY = interpolate(progress.value, [0, 1], [200, targetY - SCREEN_HEIGHT / 2]);
    const scale = interpolate(progress.value, [0, 1], [1, 0.65]); 
    const rotate = interpolate(progress.value, [0, 1], [0, 360]);

    return {
      position: 'absolute',
      width: CARD_W,
      height: CARD_H,
      left: SCREEN_WIDTH / 2 - CARD_W / 2,
      top: SCREEN_HEIGHT / 2 - CARD_H / 2,
      transform: [
        { translateX },
        { translateY },
        { rotate: `${rotate}deg` },
        { scale }
      ],
      // 🔮 修复点 4: 稍微留一点透明度底色，防止闪烁
      opacity: progress.value > 0.01 ? 1 : 0, 
      zIndex: 999
    };
  });

  return (
    <Animated.View style={animatedStyle}>
      <Image source={CardImages['card_back']} style={styles.cardImg} />
    </Animated.View>
  );
};

export default function CardReading() {
  const router = useRouter();
  const { spreadId } = useLocalSearchParams();
  const spreadInfo = SPREADS[spreadId || 'single'] || SPREADS.single;
  
  const [picked, setPicked] = useState([]);
  const [isRevealing, setIsRevealing] = useState(false); 
  
  const scrollX = useSharedValue(0);
  const lastHapticIndex = useRef(-1);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      const x = event.contentOffset.x;
      scrollX.value = x;
      const currentIdx = Math.round(x / ITEM_SIZE);
      if (currentIdx !== lastHapticIndex.current) {
        lastHapticIndex.current = currentIdx;
        runOnJS(triggerHaptic)();
      }
    },
  });

  const handlePick = (index) => {
    if (isRevealing) return; 
    setPicked(prev => {
      if (prev.includes(index)) {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        return prev.filter(i => i !== index);
      }
      if (prev.length < spreadInfo.count) {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        return [...prev, index];
      }
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      return prev;
    });
  };

  const handleConfirm = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setIsRevealing(true); 
    
    // 🔮 现在可以安全地解除注释了
    setTimeout(() => {
      router.push({
        pathname: '/readingResult', 
        params: { pickedCards: picked.join(',') }
      });
    }, 3000); // 3秒正好够飞入动画播完
  };

  // 🔮 渲染正在飞向阵位的卡牌函数
  const renderFlyingCards = () => {
    return picked.map((cardIndex, i) => {
      const targetPos = SLOT_POSITIONS[spreadId || 'single']?.[i] || { x: 0.5, y: 0.45 };
      return (
        <FlyingCard 
          key={cardIndex}
          targetX={targetPos.x * SCREEN_WIDTH}
          targetY={targetPos.y * Dimensions.get('window').height}
          delay={i * 200}
        />
      );
    });
  };

  return (
    <View style={styles.container}>
      {/* 1. 顶部指示器 */}
      <View style={[styles.header, isRevealing && { opacity: 0.3 }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.closeBtn}>
          <Ionicons name="close" size={28} color="#FFF" />
        </TouchableOpacity>
        <Text style={styles.title}>{spreadInfo.name}</Text>
        <View style={styles.progress}>
          {Array.from({ length: spreadInfo.count }).map((_, i) => (
            <View key={i} style={[styles.dot, i < picked.length && styles.dotActive]} />
          ))}
        </View>
      </View>

      {/* 2. 主内容区：根据状态切换 牌轮 或 飞入动画 */}
      {!isRevealing ? (
        <View style={styles.wheelWrapper}>
          <Animated.FlatList
            data={Array.from({ length: 78 })}
            keyExtractor={(_, i) => i.toString()}
            horizontal
            renderItem={({ index }) => (
              <CardItem 
                index={index} 
                scrollX={scrollX} 
                isPicked={picked.includes(index)} 
                onPick={() => handlePick(index)} 
              />
            )}
            onScroll={scrollHandler}
            scrollEventThrottle={16}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
            snapToInterval={ITEM_SIZE}
            decelerationRate="fast"
          />
        </View>
      ) : (
        <View style={StyleSheet.absoluteFill} pointerEvents="none">
           {renderFlyingCards()}
           <Text style={styles.revealText}>命运之阵开启...</Text>
        </View>
      )}

      {/* 3. 底部按钮 */}
      <View style={styles.footer}>
        {picked.length === spreadInfo.count && !isRevealing ? (
          <TouchableOpacity style={styles.confirmBtn} onPress={handleConfirm}>
            <LinearGradient colors={['#FDE047', '#F59E0B']} style={styles.gradBtn}>
              <Text style={styles.btnText}>确认选牌</Text>
            </LinearGradient>
          </TouchableOpacity>
        ) : (
          !isRevealing && <Text style={styles.hintText}>请在 78 张牌中抽出 {spreadInfo.count} 张</Text>
        )}
      </View>
    </View>
  );
}

const CardItem = React.memo(({ index, scrollX, isPicked, onPick }) => {
  const animatedStyle = useAnimatedStyle(() => {
    const x = scrollX.value;
    const distance = x - (index * ITEM_SIZE);
    
    const rotate = interpolate(
      distance,
      [-SCREEN_WIDTH, 0, SCREEN_WIDTH],
      [35, 0, -35],
      Extrapolate.CLAMP
    );

    const translateY = interpolate(
      distance,
      [-SCREEN_WIDTH, 0, SCREEN_WIDTH],
      [120, 0, 120],
      Extrapolate.CLAMP
    );

    // 重点修改：不透明度始终为 1
    return {
      transform: [
        { rotate: `${rotate}deg` },
        { translateY: isPicked ? -70 : translateY },
        { scale: isPicked ? 1.2 : 1 }
      ],
      opacity: 1, // 这里改为 1，确保所有牌面不消失
      zIndex: 100 - Math.round(Math.abs(distance) / 10)
    };
  });

  return (
    <Animated.View style={[styles.cardContainer, animatedStyle]}>
      <TouchableOpacity activeOpacity={1} onPress={onPick}>
        <Image 
          source={CardImages['card_back']} 
          style={[styles.cardImg, isPicked && styles.pickedGlow]} 
        />
      </TouchableOpacity>
    </Animated.View>
  );
});

// 🔮 飞入动画子组件

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#050505' },
  header: { paddingTop: 60, alignItems: 'center' },
  closeBtn: { position: 'absolute', left: 20, top: 60 },
  title: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  progress: { flexDirection: 'row', gap: 6, marginTop: 15 },
  dot: { width: 30, height: 4, backgroundColor: '#1A1A1A', borderRadius: 2 },
  dotActive: { backgroundColor: '#FDE047' },
  wheelWrapper: { flex: 1, justifyContent: 'center', marginTop: 20 },
  scrollContent: { paddingHorizontal: SCREEN_WIDTH / 2 - 20, alignItems: 'center' },
  cardContainer: { width: ITEM_SIZE, height: CARD_H, justifyContent: 'center', alignItems: 'center' },
  cardImg: { 
    width: CARD_W, height: CARD_H, borderRadius: 14, 
    borderWidth: 1.5, borderColor: '#111', backgroundColor: '#000' 
  },
  pickedGlow: { borderColor: '#FDE047', borderWidth: 3 },
  footer: { height: 160, justifyContent: 'center', alignItems: 'center' },
  hintText: { color: '#444', fontSize: 15 },
  confirmBtn: { width: SCREEN_WIDTH * 0.75 },
  gradBtn: { paddingVertical: 18, borderRadius: 45, alignItems: 'center' },
  btnText: { color: '#221100', fontSize: 18, fontWeight: 'bold' },
  // 🔮 新增的文字样式
  revealText: {
    color: '#FDE047', 
    textAlign: 'center', 
    marginTop: 140, 
    fontSize: 24, 
    fontWeight: 'bold',
    letterSpacing: 4,
    textShadowColor: 'rgba(253, 224, 71, 0.5)', // 添加微光效果
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10
  }
});