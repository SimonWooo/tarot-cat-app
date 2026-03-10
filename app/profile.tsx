import { Ionicons } from '@expo/vector-icons';
import Slider from '@react-native-community/slider';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

// 🔮 简易星盘计算逻辑 (还原你的 utils/astrology)
const getZodiac = (month, day) => {
  if ((month == 3 && day >= 21) || (month == 4 && day <= 19)) return { sign: '白羊座', symbol: '♈' };
  if ((month == 4 && day >= 20) || (month == 5 && day <= 20)) return { sign: '金牛座', symbol: '♉' };
  if ((month == 5 && day >= 21) || (month == 6 && day <= 21)) return { sign: '双子座', symbol: '♊' };
  if ((month == 6 && day >= 22) || (month == 7 && day <= 22)) return { sign: '巨蟹座', symbol: '♋' };
  if ((month == 7 && day >= 23) || (month == 8 && day <= 22)) return { sign: '狮子座', symbol: '♌' };
  if ((month == 8 && day >= 23) || (month == 9 && day <= 22)) return { sign: '处女座', symbol: '♍' };
  if ((month == 9 && day >= 23) || (month == 10 && day <= 23)) return { sign: '天秤座', symbol: '♎' };
  if ((month == 10 && day >= 24) || (month == 11 && day <= 22)) return { sign: '天蝎座', symbol: '♏' };
  if ((month == 11 && day >= 23) || (month == 12 && day <= 21)) return { sign: '射手座', symbol: '♐' };
  if ((month == 12 && day >= 22) || (month == 1 && day <= 19)) return { sign: '摩羯座', symbol: '♑' };
  if ((month == 1 && day >= 20) || (month == 2 && day <= 18)) return { sign: '水瓶座', symbol: '♒' };
  return { sign: '双鱼座', symbol: '♓' };
};

export default function Profile() {
  const router = useRouter();

  // 🔮 真实动态状态：用户信息
  const [userInfo, setUserInfo] = useState({
    name: '塔罗猫探索者',
    bio: '在星辰与卡牌中寻找真实的自己 ✨',
    avatarEmoji: '🐱'
  });

  // 🔮 真实动态状态：出生信息
  const [birth, setBirth] = useState({ year: 1995, month: 6, day: 15, hour: 12, minute: 30 });

  // 弹窗控制状态
  const [showProfileEdit, setShowProfileEdit] = useState(false);
  const [showBirthEdit, setShowBirthEdit] = useState(false);
  
  // 编辑时的临时状态
  const [tempUser, setTempUser] = useState(userInfo);
  const [tempBirth, setTempBirth] = useState(birth);

  // 动态计算星盘
  const sunSign = getZodiac(birth.month, birth.day);
  const moonSign = getZodiac((birth.month + 3) % 12 || 12, birth.day); // 模拟月亮算法
  const risingSign = getZodiac(birth.month, (birth.day + birth.hour) % 28 || 1); // 模拟上升算法

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#1F1135', '#160925']} style={StyleSheet.absoluteFill} />

      {/* 顶部导航 */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>我的主页</Text>
        <TouchableOpacity onPress={() => setShowProfileEdit(true)}>
          <Ionicons name="settings-outline" size={26} color="#A899C0" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* 👤 动态用户信息卡片 */}
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <LinearGradient colors={['#EC4899', '#A855F7']} style={styles.avatarGradient}>
              <Text style={styles.avatarText}>{userInfo.avatarEmoji}</Text>
            </LinearGradient>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{userInfo.name}</Text>
            <Text style={styles.userId}>ID: 8823109</Text>
            <Text style={styles.userBio}>{userInfo.bio}</Text>
          </View>
          <TouchableOpacity style={styles.editBtn} onPress={() => setShowProfileEdit(true)}>
            <Ionicons name="pencil" size={16} color="#D8B4FE" />
          </TouchableOpacity>
        </View>

        {/* 📊 数据统计栏 */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>占卜次数</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>3</Text>
            <Text style={styles.statLabel}>保存画像</Text>
          </View>
          <View style={styles.statDivider} />
{/* 把原來的 View 換成 TouchableOpacity，加上 onPress */}
          <TouchableOpacity 
            style={styles.statItem} 
            activeOpacity={0.7}
            onPress={() => router.push('/myPosts')}
          >
            <Text style={styles.statNumber}>5</Text>
            <Text style={styles.statLabel}>社区发帖</Text>
          </TouchableOpacity>
        </View>

        {/* 🌟 动态星盘配置卡片 (随生日改变) */}
        <LinearGradient colors={['rgba(168, 85, 247, 0.15)', 'rgba(168, 85, 247, 0.05)']} style={styles.astroCard}>
          <View style={styles.cardHeader}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Ionicons name="planet" size={20} color="#FDE047" />
              <Text style={styles.cardTitle}>我的星盘配置</Text>
            </View>
            <TouchableOpacity onPress={() => setShowBirthEdit(true)}>
              <Text style={{ color: '#F472B6', fontSize: 13 }}>重新测算</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.astroGrid}>
            <AstroItem symbol={sunSign.symbol} sign={sunSign.sign} label="太阳" />
            <AstroItem symbol={moonSign.symbol} sign={moonSign.sign} label="月亮" />
            <AstroItem symbol={risingSign.symbol} sign={risingSign.sign} label="上升" />
          </View>
        </LinearGradient>

        {/* 📋 菜单列表 */}
        <View style={styles.menuContainer}>
          <MenuRow icon="calendar-outline" title="编辑出生信息" color="#F472B6" onPress={() => setShowBirthEdit(true)} />
          <MenuRow icon="bookmarks-outline" title="我的占卜记录" color="#A855F7" />
          <MenuRow icon="heart-outline" title="我的真爱画像" color="#EC4899" />
          <MenuRow icon="shield-checkmark-outline" title="隐私设置" color="#10B981" />
          <MenuRow icon="help-circle-outline" title="帮助与反馈" color="#3B82F6" hasBorder={false} />
        </View>

        <TouchableOpacity style={styles.logoutBtn} onPress={() => alert('已退出登录')}>
          <Text style={styles.logoutText}>退出登录</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* 📱 底部导航栏 */}
      <View style={styles.tabBar}>
        <TouchableOpacity style={styles.tabItem} activeOpacity={0.7} onPress={() => router.replace('/')}>
          <Ionicons name="home-outline" size={24} color="#666" />
          <Text style={styles.tabText}>首页</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem} activeOpacity={0.7} onPress={() => router.replace('/community')}>
          <Ionicons name="people-outline" size={24} color="#666" />
          <Text style={styles.tabText}>社区</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem} activeOpacity={1}>
          <Ionicons name="person" size={24} color="#F472B6" />
          <Text style={[styles.tabText, { color: '#F472B6' }]}>我的</Text>
        </TouchableOpacity>
      </View>

      {/* 🔮 弹窗 1：编辑个人资料 (对应 SettingsModal) */}
      <Modal visible={showProfileEdit} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>编辑个人资料</Text>
              <TouchableOpacity onPress={() => setShowProfileEdit(false)}>
                <Ionicons name="close" size={24} color="#A899C0" />
              </TouchableOpacity>
            </View>
            
            <Text style={styles.inputLabel}>昵称</Text>
            <TextInput 
              style={styles.inputBox} 
              value={tempUser.name}
              onChangeText={(txt) => setTempUser({...tempUser, name: txt})}
              placeholderTextColor="#666"
            />
            
            <Text style={styles.inputLabel}>个性签名</Text>
            <TextInput 
              style={[styles.inputBox, { height: 80, textAlignVertical: 'top' }]} 
              value={tempUser.bio}
              multiline
              onChangeText={(txt) => setTempUser({...tempUser, bio: txt})}
              placeholderTextColor="#666"
            />

            <TouchableOpacity 
              style={styles.saveBtn} 
              onPress={() => { setUserInfo(tempUser); setShowProfileEdit(false); }}
            >
              <LinearGradient colors={['#F43F5E', '#EC4899']} style={styles.saveBtnGradient}>
                <Text style={styles.saveBtnText}>保存修改</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* 🔮 弹窗 2：编辑出生信息 (对应 BirthInfoEditModal) */}
      <Modal visible={showBirthEdit} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>星盘测算信息</Text>
              <TouchableOpacity onPress={() => setShowBirthEdit(false)}>
                <Ionicons name="close" size={24} color="#A899C0" />
              </TouchableOpacity>
            </View>
            
            <View style={styles.sliderRow}>
              <SliderItem label="年" value={tempBirth.year} min={1950} max={2010} onValueChange={(v) => setTempBirth({...tempBirth, year: v})} />
              <SliderItem label="月" value={tempBirth.month} min={1} max={12} onValueChange={(v) => setTempBirth({...tempBirth, month: v})} />
              <SliderItem label="日" value={tempBirth.day} min={1} max={31} onValueChange={(v) => setTempBirth({...tempBirth, day: v})} />
            </View>

            <View style={[styles.sliderRow, { marginTop: 20 }]}>
              <SliderItem label="时" value={tempBirth.hour} min={0} max={23} onValueChange={(v) => setTempBirth({...tempBirth, hour: v})} />
              <SliderItem label="分" value={tempBirth.minute} min={0} max={59} onValueChange={(v) => setTempBirth({...tempBirth, minute: v})} />
            </View>

            <TouchableOpacity 
              style={[styles.saveBtn, { marginTop: 30 }]} 
              onPress={() => { setBirth(tempBirth); setShowBirthEdit(false); }}
            >
              <LinearGradient colors={['#8B5CF6', '#C084FC']} style={styles.saveBtnGradient}>
                <Text style={styles.saveBtnText}>重新测算星盘</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </View>
  );
}

// 星盘图标组件
const AstroItem = ({ symbol, sign, label }) => (
  <View style={styles.astroItem}>
    <View style={styles.astroIconBox}>
      <Text style={styles.astroSymbol}>{symbol}</Text>
    </View>
    <Text style={styles.astroSign}>{sign}</Text>
    <Text style={styles.astroLabel}>{label}</Text>
  </View>
);

// 菜单行组件
const MenuRow = ({ icon, title, color, hasBorder = true, onPress = () => {} }) => (
  <TouchableOpacity style={[styles.menuRow, hasBorder && styles.menuBorder]} activeOpacity={0.7} onPress={onPress}>
    <View style={[styles.menuIconBox, { backgroundColor: `${color}20` }]}>
      <Ionicons name={icon} size={20} color={color} />
    </View>
    <Text style={styles.menuTitle}>{title}</Text>
    <Ionicons name="chevron-forward" size={20} color="#666" />
  </TouchableOpacity>
);

// 滑动条组件
const SliderItem = ({ label, value, min, max, onValueChange }) => (
  <View style={styles.sliderCol}>
    <Slider
      style={{ width: '100%', height: 40 }} minimumValue={min} maximumValue={max} step={1} value={value} onValueChange={onValueChange}
      minimumTrackTintColor="#F472B6" maximumTrackTintColor="#4C1D95" thumbTintColor="#F9A8D4"
    />
    <Text style={styles.sliderValue}>{label === '时' || label === '分' ? String(value).padStart(2, '0') : value}</Text>
    <Text style={styles.sliderLabel}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1A0B2E' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 60, paddingHorizontal: 20, paddingBottom: 15 },
  headerTitle: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 120 },

  profileCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: 20, padding: 20, marginBottom: 20, borderWidth: 1, borderColor: 'rgba(168, 85, 247, 0.2)' },
  avatarContainer: { marginRight: 15 },
  avatarGradient: { width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontSize: 32 },
  userInfo: { flex: 1 },
  userName: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 4 },
  userId: { color: '#A899C0', fontSize: 12, marginBottom: 8 },
  userBio: { color: '#D8B4FE', fontSize: 13 },
  editBtn: { alignSelf: 'flex-start', padding: 8, backgroundColor: 'rgba(168, 85, 247, 0.1)', borderRadius: 12 },

  statsRow: { flexDirection: 'row', backgroundColor: 'rgba(0, 0, 0, 0.2)', borderRadius: 20, paddingVertical: 20, marginBottom: 20, borderWidth: 1, borderColor: 'rgba(255, 255, 255, 0.05)' },
  statItem: { flex: 1, alignItems: 'center' },
  statNumber: { color: '#FFF', fontSize: 22, fontWeight: 'bold', marginBottom: 4 },
  statLabel: { color: '#A899C0', fontSize: 12 },
  statDivider: { width: 1, backgroundColor: 'rgba(255, 255, 255, 0.1)', marginVertical: 5 },

  astroCard: { borderRadius: 20, padding: 20, marginBottom: 20, borderWidth: 1, borderColor: 'rgba(168, 85, 247, 0.3)' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  cardTitle: { color: '#FDE047', fontSize: 16, fontWeight: 'bold' },
  astroGrid: { flexDirection: 'row', justifyContent: 'space-around' },
  astroItem: { alignItems: 'center' },
  astroIconBox: { width: 48, height: 48, borderRadius: 24, backgroundColor: 'rgba(0, 0, 0, 0.3)', alignItems: 'center', justifyContent: 'center', marginBottom: 8, borderWidth: 1, borderColor: 'rgba(168, 85, 247, 0.3)' },
  astroSymbol: { fontSize: 22, color: '#D8B4FE' },
  astroSign: { color: '#FFF', fontSize: 14, fontWeight: 'bold', marginBottom: 2 },
  astroLabel: { color: '#A899C0', fontSize: 12 },

  menuContainer: { backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: 20, paddingHorizontal: 20, marginBottom: 30, borderWidth: 1, borderColor: 'rgba(168, 85, 247, 0.2)' },
  menuRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16 },
  menuBorder: { borderBottomWidth: 1, borderBottomColor: 'rgba(255, 255, 255, 0.05)' },
  menuIconBox: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  menuTitle: { flex: 1, color: '#FFF', fontSize: 15 },

  logoutBtn: { backgroundColor: 'rgba(239, 68, 68, 0.1)', borderRadius: 16, paddingVertical: 16, alignItems: 'center', borderWidth: 1, borderColor: 'rgba(239, 68, 68, 0.3)' },
  logoutText: { color: '#FCA5A5', fontSize: 16, fontWeight: 'bold' },

  tabBar: { flexDirection: 'row', height: 85, backgroundColor: 'rgba(15, 15, 26, 0.95)', borderTopWidth: 1, borderTopColor: '#222', paddingBottom: 20, position: 'absolute', bottom: 0, width: '100%' },
  tabItem: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 10 },
  tabText: { fontSize: 12, marginTop: 4, fontWeight: '500' },

  // 🔮 弹窗样式
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#1C1235', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, paddingBottom: 40, borderWidth: 1, borderColor: 'rgba(168, 85, 247, 0.3)' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  modalTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  inputLabel: { color: '#D8B4FE', fontSize: 14, marginBottom: 8, marginTop: 10 },
  inputBox: { backgroundColor: 'rgba(0,0,0,0.3)', borderWidth: 1, borderColor: 'rgba(168, 85, 247, 0.3)', borderRadius: 12, color: '#FFF', padding: 15, fontSize: 16 },
  saveBtn: { marginTop: 24, borderRadius: 16, overflow: 'hidden' },
  saveBtnGradient: { paddingVertical: 16, alignItems: 'center' },
  saveBtnText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },

  sliderRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  sliderCol: { flex: 1, alignItems: 'center' },
  sliderValue: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginTop: -5 },
  sliderLabel: { color: '#A899C0', fontSize: 12, marginTop: 2 },
});