import { Ionicons } from '@expo/vector-icons';
import Slider from '@react-native-community/slider'; // 🔮 引入真实的滑动条
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function TrueLoveInput() {
  const router = useRouter();
  
  // 🔮 所有真实的表单数据状态
  const [year, setYear] = useState(1995);
  const [month, setMonth] = useState(6);
  const [day, setDay] = useState(15);
  const [hour, setHour] = useState(12);
  const [minute, setMinute] = useState(30);
  
  const [gender, setGender] = useState('女性');
  const [birthPlace, setBirthPlace] = useState('北京');
  
  // 伴侣类型选择状态
  const [partnerType, setPartnerType] = useState('温柔体贴型');
  const [isTypeModalVisible, setIsTypeModalVisible] = useState(false);
  const typeOptions = ['温柔体贴型', '冒险大胆型', '智慧睿智型', '艺术创意型', '雄心勃勃型'];

  // 点击生成按钮，带着数据跳转到结果页
  const handleGenerate = () => {
    // 实际项目中可以通过 params 把数据传过去，这里先直接跳转演示动画
    router.push('/trueLoveResult');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#FFF" />
          <Text style={styles.backText}>返回</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.titleArea}>
          <View style={styles.titleRow}>
            <Ionicons name="heart-outline" size={32} color="#F472B6" />
            <Text style={styles.mainTitle}>真爱画像</Text>
          </View>
          <Text style={styles.subTitle}>通过宇宙能量排列发现你的命定伴侣</Text>
        </View>

        {/* 1. 动态出生日期卡片 */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>出生日期</Text>
          <View style={styles.sliderRow}>
            <SliderItem label="年" value={year} min={1950} max={2010} onValueChange={setYear} />
            <SliderItem label="月" value={month} min={1} max={12} onValueChange={setMonth} />
            <SliderItem label="日" value={day} min={1} max={31} onValueChange={setDay} />
          </View>
        </View>

        {/* 2. 动态出生时间卡片 */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>出生时间</Text>
          <View style={styles.sliderRow}>
            <SliderItem label="时" value={hour} min={0} max={23} onValueChange={setHour} />
            <SliderItem label="分" value={minute} min={0} max={59} onValueChange={setMinute} />
          </View>
        </View>

        {/* 3. 可点击的性取向卡片 */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>性取向</Text>
          <View style={styles.buttonRow}>
            {['男性', '女性', '其他'].map((item) => (
              <TouchableOpacity 
                key={item} 
                style={[styles.radioBtn, gender === item && styles.radioBtnActive]}
                onPress={() => setGender(item)} // 🔮 这里绑定了点击切换事件
                activeOpacity={0.7}
              >
                <Text style={[styles.radioText, gender === item && styles.radioTextActive]}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* 4. 出生地输入框 */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>出生地</Text>
          <View style={styles.inputBox}>
            <TextInput 
              style={styles.input}
              value={birthPlace}
              onChangeText={setBirthPlace} // 🔮 键盘输入实时更新
              placeholder="请输入城市名称"
              placeholderTextColor="#666"
            />
          </View>
        </View>

        {/* 5. 弹窗选择：偏好的伴侣类型 */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>偏好的伴侣类型</Text>
          <TouchableOpacity 
            style={styles.inputBox} 
            activeOpacity={0.7}
            onPress={() => setIsTypeModalVisible(true)} // 🔮 点击呼出选择弹窗
          >
            <Text style={styles.inputText}>{partnerType}</Text>
            <Ionicons name="chevron-down" size={20} color="#A899C0" />
          </TouchableOpacity>
        </View>

      </ScrollView>

      {/* 底部生成按钮 */}
      <View style={styles.footer}>
        <TouchableOpacity activeOpacity={0.8} onPress={handleGenerate}>
          <LinearGradient colors={['#F43F5E', '#EC4899']} style={styles.submitBtn}>
            <Ionicons name="sparkles" size={20} color="#FFF" style={{ marginRight: 8 }} />
            <Text style={styles.submitText}>生成画像</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* 🔮 伴侣类型选择弹窗 (Modal) */}
      <Modal
        visible={isTypeModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsTypeModalVisible(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay} 
          activeOpacity={1} 
          onPress={() => setIsTypeModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>选择伴侣类型</Text>
            {typeOptions.map((item) => (
              <TouchableOpacity 
                key={item} 
                style={styles.modalOption}
                onPress={() => {
                  setPartnerType(item);
                  setIsTypeModalVisible(false);
                }}
              >
                <Text style={[
                  styles.modalOptionText, 
                  partnerType === item && styles.modalOptionTextActive
                ]}>{item}</Text>
                {partnerType === item && <Ionicons name="checkmark-circle" size={24} color="#F472B6" />}
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>

    </View>
  );
}

// 🔮 真实的滑动条子组件封装
const SliderItem = ({ label, value, min, max, onValueChange }) => (
  <View style={styles.sliderCol}>
    <Slider
      style={{ width: '100%', height: 40 }}
      minimumValue={min}
      maximumValue={max}
      step={1}
      value={value}
      onValueChange={onValueChange}
      minimumTrackTintColor="#F472B6" // 划过的轨迹（粉色）
      maximumTrackTintColor="#4C1D95" // 未划过的轨迹（深紫色）
      thumbTintColor="#F9A8D4"        // 拖动圆点的颜色（浅粉色）
    />
    <Text style={styles.sliderValue}>
      {/* 如果是时间，不足两位补0，如 9 变成 09 */}
      {label === '时' || label === '分' ? String(value).padStart(2, '0') : value}
    </Text>
    <Text style={styles.sliderLabel}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1C1235' },
  header: { paddingTop: 60, paddingHorizontal: 20, paddingBottom: 10 },
  backBtn: { flexDirection: 'row', alignItems: 'center' },
  backText: { color: '#FFF', fontSize: 16, marginLeft: 4 },
  
  scrollContent: { paddingHorizontal: 20, paddingBottom: 120 },
  
  titleArea: { marginTop: 10, marginBottom: 30 },
  titleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  mainTitle: { color: '#F472B6', fontSize: 32, fontWeight: 'bold', marginLeft: 10 },
  subTitle: { color: '#A899C0', fontSize: 14 },

  card: { 
    backgroundColor: 'rgba(255, 255, 255, 0.03)', 
    borderRadius: 16, 
    padding: 20, 
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(168, 85, 247, 0.2)'
  },
  cardTitle: { color: '#FFF', fontSize: 16, marginBottom: 10, fontWeight: '500' },

  sliderRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  sliderCol: { flex: 1, alignItems: 'center' },
  sliderValue: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginTop: -5 },
  sliderLabel: { color: '#A899C0', fontSize: 12, marginTop: 2 },

  buttonRow: { flexDirection: 'row', gap: 12 },
  radioBtn: { flex: 1, paddingVertical: 12, borderRadius: 12, backgroundColor: 'rgba(255, 255, 255, 0.05)', alignItems: 'center', borderWidth: 1, borderColor: 'transparent' },
  radioBtnActive: { borderColor: '#F472B6', backgroundColor: 'rgba(244, 114, 182, 0.1)' },
  radioText: { color: '#FFF', fontSize: 15, fontWeight: 'bold' },
  radioTextActive: { color: '#FFF' },

  inputBox: { backgroundColor: 'rgba(0, 0, 0, 0.2)', borderRadius: 12, padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(168, 85, 247, 0.2)' },
  input: { color: '#FFF', fontSize: 16, width: '100%' },
  inputText: { color: '#FFF', fontSize: 16 },

  footer: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 20, paddingBottom: 40, backgroundColor: '#1C1235' },
  submitBtn: { flexDirection: 'row', paddingVertical: 18, borderRadius: 30, alignItems: 'center', justifyContent: 'center' },
  submitText: { color: '#FFF', fontSize: 18, fontWeight: 'bold', letterSpacing: 1 },

  // 🔮 弹窗样式
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#1C1235', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, paddingBottom: 40, borderWidth: 1, borderColor: 'rgba(168, 85, 247, 0.3)' },
  modalTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  modalOption: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
  modalOptionText: { color: '#A899C0', fontSize: 16 },
  modalOptionTextActive: { color: '#F472B6', fontWeight: 'bold' },
});