import { Ionicons } from '@expo/vector-icons';
import Slider from '@react-native-community/slider';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const WORLD_LOCATIONS = {
  '中国': ['北京市', '上海市', '广州市', '深圳市', '成都市', '杭州市', '重庆市', '武汉市'],
  '美国 (USA)': ['纽约 (New York)', '洛杉矶 (Los Angeles)', '芝加哥 (Chicago)', '旧金山 (San Francisco)'],
  '英国 (UK)': ['伦敦 (London)', '曼彻斯特 (Manchester)', '爱丁堡 (Edinburgh)'],
  '日本 (Japan)': ['东京 (Tokyo)', '大阪 (Osaka)', '京都 (Kyoto)'],
  '澳大利亚 (Australia)': ['悉尼 (Sydney)', '墨尔本 (Melbourne)', '布里斯班 (Brisbane)'],
  '加拿大 (Canada)': ['多伦多 (Toronto)', '温哥华 (Vancouver)'],
  '法国 (France)': ['巴黎 (Paris)', '里昂 (Lyon)'],
};

export default function OnboardingScreen() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [birthData, setBirthData] = useState({
    year: 1995, month: 6, day: 15,
    hour: 12, minute: 0,
    isTimeUnknown: false,
    country: '', city: ''
  });

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      if (!birthData.country || !birthData.city) {
        alert('请选择你的出生国家和城市哦！');
        return;
      }
      router.replace('/home');
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      router.replace('/'); 
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#1F1135', '#160925']} style={StyleSheet.absoluteFill} />

      <View style={styles.header}>
        <TouchableOpacity onPress={handleBack} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
        </TouchableOpacity>
        
        <View style={styles.progressContainer}>
          <View style={[styles.progressDot, step >= 1 && styles.progressDotActive]} />
          <View style={[styles.progressLine, step >= 2 && styles.progressLineActive]} />
          <View style={[styles.progressDot, step >= 2 && styles.progressDotActive]} />
          <View style={[styles.progressLine, step >= 3 && styles.progressLineActive]} />
          <View style={[styles.progressDot, step >= 3 && styles.progressDotActive]} />
        </View>
        
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {step === 1 && (
          <View style={styles.stepContainer}>
            <Text style={styles.title}>你的出生日期</Text>
            <Text style={styles.subtitle}>星盘的基石，请输入你的阳历生日</Text>
            
            <View style={styles.card}>
              <SliderItem label="年份" value={birthData.year} min={1950} max={2010} onValueChange={(v) => setBirthData({...birthData, year: v})} />
              <SliderItem label="月份" value={birthData.month} min={1} max={12} onValueChange={(v) => setBirthData({...birthData, month: v})} />
              <SliderItem label="日期" value={birthData.day} min={1} max={31} onValueChange={(v) => setBirthData({...birthData, day: v})} />
            </View>
          </View>
        )}

        {step === 2 && (
          <View style={styles.stepContainer}>
            <Text style={styles.title}>你的出生时间</Text>
            <Text style={styles.subtitle}>精确的时间能解锁更准确的上升星座</Text>
            
            <View style={[styles.card, birthData.isTimeUnknown && { opacity: 0.5 }]}>
              <SliderItem label="时" value={birthData.hour} min={0} max={23} onValueChange={(v) => setBirthData({...birthData, hour: v})} />
              <SliderItem label="分" value={birthData.minute} min={0} max={59} onValueChange={(v) => setBirthData({...birthData, minute: v})} />
            </View>

            <TouchableOpacity 
              style={styles.unknownBtn}
              onPress={() => setBirthData({...birthData, isTimeUnknown: !birthData.isTimeUnknown, hour: 12, minute: 0})}
            >
              <Ionicons name={birthData.isTimeUnknown ? "checkbox" : "square-outline"} size={24} color="#F472B6" />
              <Text style={styles.unknownText}>我不知道准确的出生时间</Text>
            </TouchableOpacity>
          </View>
        )}

        {step === 3 && (
          <View style={styles.stepContainer}>
            <Text style={styles.title}>你的出生地点</Text>
            <Text style={styles.subtitle}>地理坐标决定了星体在地球上的投影</Text>
            
            <Text style={styles.sectionLabel}>选择国家 / 地区</Text>
            <View style={styles.pillContainer}>
              {Object.keys(WORLD_LOCATIONS).map((country) => (
                <TouchableOpacity 
                  key={country} 
                  style={[styles.pill, birthData.country === country && styles.pillActive]}
                  onPress={() => setBirthData({...birthData, country, city: ''})}
                >
                  <Text style={[styles.pillText, birthData.country === country && styles.pillTextActive]}>{country}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {birthData.country ? (
              <View>
                <Text style={styles.sectionLabel}>选择城市</Text>
                <View style={styles.pillContainer}>
                  {WORLD_LOCATIONS[birthData.country].map((city) => (
                    <TouchableOpacity 
                      key={city} 
                      style={[styles.pill, birthData.city === city && styles.pillActive]}
                      onPress={() => setBirthData({...birthData, city})}
                    >
                      <Text style={[styles.pillText, birthData.city === city && styles.pillTextActive]}>{city}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            ) : null}
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
          <LinearGradient colors={['#F43F5E', '#EC4899']} style={styles.nextBtnGradient}>
            <Text style={styles.nextBtnText}>{step === 3 ? '完成注册并进入' : '下一步'}</Text>
            <Ionicons name="arrow-forward" size={20} color="#FFF" />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const SliderItem = ({ label, value, min, max, onValueChange }) => (
  <View style={styles.sliderBox}>
    <View style={styles.sliderHeader}>
      <Text style={styles.sliderLabel}>{label}</Text>
      <Text style={styles.sliderValue}>
        {label === '时' || label === '分' ? String(value).padStart(2, '0') : value}
      </Text>
    </View>
    <Slider
      style={{ width: '100%', height: 40 }} minimumValue={min} maximumValue={max} step={1} value={value} onValueChange={onValueChange}
      minimumTrackTintColor="#F472B6" maximumTrackTintColor="#4C1D95" thumbTintColor="#F9A8D4"
    />
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1A0B2E' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 60, paddingHorizontal: 20, paddingBottom: 20 },
  backBtn: { padding: 8, backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 12 },
  
  progressContainer: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  progressDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#4C1D95' },
  progressDotActive: { backgroundColor: '#F472B6', shadowColor: '#F472B6', shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.8, shadowRadius: 10 },
  progressLine: { width: 40, height: 3, backgroundColor: '#4C1D95' },
  progressLineActive: { backgroundColor: '#F472B6' },

  content: { paddingHorizontal: 20, paddingBottom: 120 },
  stepContainer: { paddingTop: 20 },
  title: { color: '#FFF', fontSize: 28, fontWeight: 'bold', marginBottom: 8 },
  subtitle: { color: '#A899C0', fontSize: 14, marginBottom: 30 },

  card: { backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: 20, padding: 20, borderWidth: 1, borderColor: 'rgba(168, 85, 247, 0.2)' },
  sliderBox: { marginBottom: 20 },
  sliderHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: -5 },
  sliderLabel: { color: '#A899C0', fontSize: 14 },
  sliderValue: { color: '#F472B6', fontSize: 20, fontWeight: 'bold' },

  unknownBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 20, gap: 10, padding: 15, backgroundColor: 'rgba(244, 114, 182, 0.1)', borderRadius: 15 },
  unknownText: { color: '#F472B6', fontSize: 15 },

  sectionLabel: { color: '#D8B4FE', fontSize: 16, marginBottom: 15, marginTop: 10, fontWeight: 'bold' },
  pillContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 30 },
  pill: { paddingHorizontal: 16, paddingVertical: 12, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.05)', borderWidth: 1, borderColor: 'rgba(168, 85, 247, 0.3)' },
  pillActive: { backgroundColor: 'rgba(244, 114, 182, 0.2)', borderColor: '#F472B6' },
  pillText: { color: '#A899C0', fontSize: 15 },
  pillTextActive: { color: '#FFF', fontWeight: 'bold' },

  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, paddingBottom: 40, backgroundColor: '#1A0B2E' },
  nextBtn: { borderRadius: 16, overflow: 'hidden', shadowColor: '#EC4899', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 10 },
  nextBtnGradient: { flexDirection: 'row', height: 56, alignItems: 'center', justifyContent: 'center', gap: 10 },
  nextBtnText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
});