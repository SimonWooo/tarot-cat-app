import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomePage() {
  const router = useRouter();
  const floatAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, { toValue: 1, duration: 1500, useNativeDriver: true }),
        Animated.timing(floatAnim, { toValue: 0, duration: 1500, useNativeDriver: true })
      ])
    ).start();
  }, []);

  return (
    <View style={styles.container}>
      
      {/* 核心内容区 */}
      <View style={styles.contentWrapper}>
        <View style={styles.mainContent}>
          <Animated.View style={[
            styles.catWrapper, 
            { transform: [{ translateY: floatAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -15] }) }] }
          ]}>
            <Text style={styles.catEmoji}>🐱</Text>
          </Animated.View>

          <Text style={styles.title}>塔罗猫</Text>
          <Text style={styles.subtitle}>探索你的神秘之旅</Text>
        </View>

        <View style={styles.menuContainer}>
          {/* 🔮 业务线 1：真爱画像 */}
          <TouchableOpacity activeOpacity={0.8} onPress={() => router.push('/trueLoveInput')}>
            <LinearGradient colors={['rgba(236,72,153,0.15)', 'rgba(244,63,94,0.15)']} style={styles.buttonCard}>
              <View style={styles.buttonLeft}>
                <LinearGradient colors={['#F472B6', '#F43F5E']} style={styles.iconBox}>
                  <Ionicons name="heart" size={24} color="white" />
                </LinearGradient>
                <View>
                  <Text style={styles.buttonTitle}>生成真爱画像</Text>
                  <Text style={styles.buttonDesc}>找到你的命中注定</Text>
                </View>
              </View>
              <Ionicons name="sparkles" size={24} color="#F9A8D4" />
            </LinearGradient>
          </TouchableOpacity>

          {/* 🔮 业务线 2：塔罗抽牌 */}
          <TouchableOpacity activeOpacity={0.8} style={{ marginTop: 16 }} onPress={() => router.push('/spreadSelection')}>
            <LinearGradient colors={['rgba(168,85,247,0.15)', 'rgba(99,102,241,0.15)']} style={[styles.buttonCard, { borderColor: 'rgba(168,85,247,0.3)' }]}>
              <View style={styles.buttonLeft}>
                <LinearGradient colors={['#C084FC', '#6366F1']} style={styles.iconBox}>
                  <Ionicons name="star" size={24} color="white" />
                </LinearGradient>
                <View>
                  <Text style={styles.buttonTitle}>开始塔罗抽牌</Text>
                  <Text style={styles.buttonDesc}>探索神秘牌阵</Text>
                </View>
              </View>
              <Ionicons name="sparkles" size={24} color="#D8B4FE" />
            </LinearGradient>
          </TouchableOpacity>

        </View>
      </View>

      {/* 📱 底部导航栏 */}
      <View style={styles.tabBar}>
        {/* 首页按钮 */}
        <TouchableOpacity style={styles.tabItem} activeOpacity={0.7} onPress={() => router.replace('/')}>
          <Ionicons name="home" size={24} color="#F472B6" />
          <Text style={[styles.tabText, { color: '#F472B6' }]}>首页</Text>
        </TouchableOpacity>
        
        {/* 社区按钮 */}
        <TouchableOpacity style={styles.tabItem} activeOpacity={0.7} onPress={() => router.push('/community')}>
          <Ionicons name="people-outline" size={24} color="#666" />
          <Text style={styles.tabText}>社区</Text>
        </TouchableOpacity>
        
        {/* 🔮 我的按钮 - 已经修改为跳转到 profile */}
        <TouchableOpacity style={styles.tabItem} activeOpacity={0.7} onPress={() => router.push('/profile')}>
          <Ionicons name="person-outline" size={24} color="#666" />
          <Text style={styles.tabText}>我的</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F1A', 
  },
  contentWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  mainContent: {
    alignItems: 'center',
    marginBottom: 60,
  },
  catWrapper: {
    width: 120,
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    shadowColor: '#A855F7',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 20,
  },
  catEmoji: {
    fontSize: 80,
  },
  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#FDE047', 
    marginBottom: 10,
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 16,
    color: '#E9D5FF',
    opacity: 0.8,
  },
  menuContainer: {
    width: '100%',
  },
  buttonCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(244,114,182,0.3)',
  },
  buttonLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  buttonTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  buttonDesc: {
    color: '#E9D5FF',
    fontSize: 13,
    opacity: 0.7,
  },
  tabBar: { 
    flexDirection: 'row', 
    height: 90, 
    backgroundColor: 'rgba(15, 15, 26, 0.95)', 
    borderTopWidth: 1, 
    borderTopColor: '#222', 
    paddingBottom: 20 
  },
  tabItem: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginTop: 10 
  },
  tabText: { 
    fontSize: 12, 
    color: '#666', 
    marginTop: 4,
    fontWeight: '500'
  }
});