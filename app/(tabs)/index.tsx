// 🔮 补丁 1：注入原生随机数生成器（必须在第一行）
import 'react-native-get-random-values';

// 🛠️ 补丁 2：打造完美的“虚拟浏览器环境”
if (typeof global.localStorage === 'undefined') {
  let store = {};
  global.localStorage = {
    getItem: (key) => store[key] || null,
    setItem: (key, value) => { store[key] = String(value); },
    removeItem: (key) => { delete store[key]; },
    clear: () => { store = {}; }
  };
}
if (typeof global.window === 'undefined') { global.window = global; }
if (typeof global.location === 'undefined') { global.location = { href: 'http://localhost', search: '' }; }
if (typeof global.navigator === 'undefined') {
  global.navigator = { userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0) AppleWebKit/605.1.15 Safari/604.1' }; 
}

// ☁️ 核心：恢复最安全、最基础的整包引入，绝对不让 Metro 崩溃！
import cloudbase from '@cloudbase/js-sdk';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Animated, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

// 🔑 初始化腾讯云环境
const tcbApp = cloudbase.init({
  env: 'tarot-cat-5g85iy7wc0313a71'
});
const auth = tcbApp.auth({ persistence: 'local' });
const db = tcbApp.database();

export default function LoginScreen() {
  const router = useRouter();
  
  const [screenState, setScreenState] = useState('splash');
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const fadeAnim = useState(new Animated.Value(0))[0];
  const catFloatAnim = useState(new Animated.Value(0))[0];

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(catFloatAnim, { toValue: 1, duration: 1500, useNativeDriver: true }),
        Animated.timing(catFloatAnim, { toValue: 0, duration: 1500, useNativeDriver: true })
      ])
    ).start();

    const timer = setTimeout(() => {
      setScreenState('auth');
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }).start();
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleAuth = async () => {
    if (!email || !password) {
      alert('请填写邮箱和密码哦！');
      return;
    }

    setIsLoading(true);

    try {
      // 1. 获取通行证
      const loginState = await auth.getLoginState();
      if (!loginState) {
        console.log("正在申请匿名访客通行证...");
        if (auth.anonymousAuthProvider) {
          await auth.anonymousAuthProvider().signIn();
        } else {
          await auth.signInAnonymously();
        }
        console.log("通行证申请成功！");
      }

      const usersCollection = db.collection('users');

      if (isLoginMode) {
        // 🔮 【登录逻辑】
        const res = await usersCollection.where({
          email: email,
          password: password 
        }).get();

        if (res.data.length > 0) {
          setIsLoading(false);
          router.replace('/onboarding');
        } else {
          setIsLoading(false);
          alert('邮箱或密码错误，或者账号不存在！');
        }

      } else {
        // 🔮 【注册逻辑】
        const checkRes = await usersCollection.where({ email: email }).get();
        
        if (checkRes.data.length > 0) {
          setIsLoading(false);
          alert('这个邮箱已经被注册过啦，请直接登录！');
          return;
        }

        // 写入腾讯云数据库
        await usersCollection.add({
          email: email,
          password: password,
          createdAt: new Date().toISOString()
        });

        setIsLoading(false);
        alert('注册成功！即将为你开启神秘之旅✨');
        router.replace('/onboarding');
      }

    } catch (error) {
      setIsLoading(false);
      console.error("云开发报错:", error);
      alert(`连接失败: ${error.message || '请检查网络'}`);
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#1F1135', '#160925']} style={StyleSheet.absoluteFill} />

      {screenState === 'splash' ? (
        <View style={styles.splashContainer}>
          <Animated.View style={{ transform: [{ translateY: catFloatAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -20] }) }] }}>
            <Text style={styles.splashCat}>🐱</Text>
          </Animated.View>
          <Text style={styles.splashTitle}>Tarot Cat</Text>
          <Text style={styles.splashSubtitle}>Your Guide Through the Universe</Text>
          
          <View style={styles.loadingDots}>
            <View style={styles.dot} />
            <View style={[styles.dot, { opacity: 0.7 }]} />
            <View style={[styles.dot, { opacity: 0.4 }]} />
          </View>
        </View>
      ) : (
        <Animated.View style={[styles.authContainer, { opacity: fadeAnim }]}>
          <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ width: '100%', alignItems: 'center' }}>
            
            <Text style={styles.authCat}>🐱</Text>
            <Text style={styles.authTitle}>{isLoginMode ? '欢迎回来' : '开启神秘之旅'}</Text>
            <Text style={styles.authSubtitle}>{isLoginMode ? '登录以连接你的宇宙能量' : '注册一个账号，保存你的真爱画像'}</Text>

            <View style={styles.inputWrapper}>
              <View style={styles.inputBox}>
                <Ionicons name="mail-outline" size={20} color="#A899C0" style={styles.inputIcon} />
                <TextInput 
                  style={styles.input} 
                  placeholder="请输入邮箱" 
                  placeholderTextColor="#666"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                />
              </View>

              <View style={styles.inputBox}>
                <Ionicons name="lock-closed-outline" size={20} color="#A899C0" style={styles.inputIcon} />
                <TextInput 
                  style={styles.input} 
                  placeholder="请输入密码" 
                  placeholderTextColor="#666"
                  secureTextEntry
                  value={password}
                  onChangeText={setPassword}
                />
              </View>
            </View>

            <TouchableOpacity style={styles.submitBtn} onPress={handleAuth} disabled={isLoading}>
              <LinearGradient colors={['#EC4899', '#A855F7']} style={styles.btnGradient}>
                {isLoading ? (
                  <ActivityIndicator color="#FFF" />
                ) : (
                  <Text style={styles.btnText}>{isLoginMode ? '登 录' : '注 册'}</Text>
                )}
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setIsLoginMode(!isLoginMode)} style={styles.switchBtn}>
              <Text style={styles.switchText}>
                {isLoginMode ? '没有账号？点击注册新账号' : '已有账号？点击直接登录'}
              </Text>
            </TouchableOpacity>

          </KeyboardAvoidingView>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1A0B2E' },
  splashContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  splashCat: { fontSize: 80, marginBottom: 20 },
  splashTitle: { fontSize: 42, fontWeight: 'bold', color: '#F9A8D4', marginBottom: 10, letterSpacing: 2 },
  splashSubtitle: { fontSize: 16, color: '#D8B4FE', opacity: 0.8 },
  loadingDots: { flexDirection: 'row', gap: 8, marginTop: 40 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#A855F7' },
  authContainer: { flex: 1, paddingHorizontal: 30, justifyContent: 'center', alignItems: 'center' },
  authCat: { fontSize: 60, marginBottom: 10 },
  authTitle: { fontSize: 28, fontWeight: 'bold', color: '#FFF', marginBottom: 8 },
  authSubtitle: { fontSize: 14, color: '#A899C0', marginBottom: 40, textAlign: 'center' },
  inputWrapper: { width: '100%', gap: 16, marginBottom: 30 },
  inputBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.05)', borderWidth: 1, borderColor: 'rgba(168, 85, 247, 0.3)', borderRadius: 16, paddingHorizontal: 16, height: 56 },
  inputIcon: { marginRight: 12 },
  input: { flex: 1, color: '#FFF', fontSize: 16 },
  submitBtn: { width: '100%', borderRadius: 16, overflow: 'hidden', shadowColor: '#EC4899', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 10 },
  btnGradient: { height: 56, alignItems: 'center', justifyContent: 'center' },
  btnText: { color: '#FFF', fontSize: 18, fontWeight: 'bold', letterSpacing: 2 },
  switchBtn: { marginTop: 20, padding: 10 },
  switchText: { color: '#F472B6', fontSize: 14 },
});