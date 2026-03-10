// 🛠️ 补丁：确保全局环境安全（防止热更新时报错）
import 'react-native-get-random-values';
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

// ☁️ 引入腾讯云开发 SDK
import cloudbase from '@cloudbase/js-sdk';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

// 🔑 初始化腾讯云环境
const tcbApp = cloudbase.init({
  env: 'tarot-cat-5g85iy7wc0313a71'
});
const auth = tcbApp.auth({ persistence: 'local' });
const db = tcbApp.database();

const AVAILABLE_TAGS = ['塔罗分享', '真爱画像', '占星交流', '情感', '牌阵心得', '预测准确'];

export default function CreatePost() {
  const router = useRouter();
  
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [imageUri, setImageUri] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 📸 打开手机相册选图片
  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8, // 压缩画质，上传更快
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const toggleTag = (tag) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  // 🚀 核心：将图文真实发往腾讯云
  const handleSubmit = async () => {
    if (!title.trim() || !content.trim()) {
      alert('标题和内容不能为空哦！');
      return;
    }

    setIsSubmitting(true);

    try {
      // 1. 确保用户有访客通行证（防掉线机制）
      const loginState = await auth.getLoginState();
      if (!loginState) {
        await auth.anonymousAuthProvider().signIn();
      }

      let uploadedFileID = null;

      // 2. 如果选了图片，先上传图片到【云存储】
      if (imageUri) {
        console.log('正在上传图片...');
        // React Native 黑科技：把本地文件路径变成可上传的二进制 Blob
        const response = await fetch(imageUri);
        const blob = await response.blob();
        
        // 生成一个不重复的文件名
        const filename = `posts/image_${Date.now()}.jpg`;

        // 上传到腾讯云存储
        const uploadRes = await tcbApp.uploadFile({
          cloudPath: filename,
          filePath: blob
        });
        
        // 拿到腾讯云返回的永久图片 ID
        uploadedFileID = uploadRes.fileID; 
        console.log('图片上传成功！FileID:', uploadedFileID);
      }

      // 3. 把标题、文字、标签和图片 ID 一起存入【云数据库】的 posts 集合
      console.log('正在保存帖子内容...');
      await db.collection('posts').add({
        title: title,
        content: content,
        tags: selectedTags,
        imageFileID: uploadedFileID, // 如果没图就是 null
        createdAt: new Date().toISOString(),
        likes: 0,
        comments: 0
      });

      setIsSubmitting(false);
      alert('发布成功！你的能量已发送至宇宙✨');
      router.back(); 

    } catch (error) {
      setIsSubmitting(false);
      console.error("发布报错详情:", error);
      alert(`发布失败: ${error.message || '请检查网络或数据库权限'}`);
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#1F1135', '#160925']} style={StyleSheet.absoluteFill} />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.cancelText}>取消</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>发布新帖</Text>
        <TouchableOpacity onPress={handleSubmit} disabled={isSubmitting}>
          {isSubmitting ? (
            <ActivityIndicator color="#F472B6" />
          ) : (
            <Text style={[styles.publishText, (!title || !content) && { opacity: 0.5 }]}>发布</Text>
          )}
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <TextInput
            style={styles.titleInput}
            placeholder="填写标题会有更多赞哦~"
            placeholderTextColor="#A899C0"
            value={title}
            onChangeText={setTitle}
            maxLength={40}
          />
          <View style={styles.divider} />

          <TextInput
            style={styles.contentInput}
            placeholder="分享你的塔罗故事、占卜心得或任何感悟..."
            placeholderTextColor="#666"
            value={content}
            onChangeText={setContent}
            multiline
            textAlignVertical="top"
          />

          {imageUri && (
            <View style={styles.imagePreviewContainer}>
              <Image source={{ uri: imageUri }} style={styles.previewImage} />
              <TouchableOpacity style={styles.removeImageBtn} onPress={() => setImageUri(null)}>
                <Ionicons name="close-circle" size={24} color="#FFF" />
              </TouchableOpacity>
            </View>
          )}

          <Text style={styles.sectionLabel}>添加话题标签</Text>
          <View style={styles.tagsContainer}>
            {AVAILABLE_TAGS.map((tag) => {
              const isActive = selectedTags.includes(tag);
              return (
                <TouchableOpacity 
                  key={tag} 
                  onPress={() => toggleTag(tag)}
                  style={[styles.tagBadge, isActive && styles.tagBadgeActive]}
                >
                  <Text style={[styles.tagText, isActive && styles.tagTextActive]}>#{tag}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>

        <View style={styles.toolbar}>
          <TouchableOpacity style={styles.toolBtn} onPress={pickImage}>
            <Ionicons name="image-outline" size={24} color="#D8B4FE" />
            <Text style={styles.toolText}>添加图片</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.toolBtn}>
            <Ionicons name="happy-outline" size={24} color="#D8B4FE" />
            <Text style={styles.toolText}>表情</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1A0B2E' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 60, paddingHorizontal: 20, paddingBottom: 15, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
  cancelText: { color: '#A899C0', fontSize: 16 },
  headerTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  publishText: { color: '#F472B6', fontSize: 16, fontWeight: 'bold' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 40 },
  titleInput: { color: '#FFF', fontSize: 20, fontWeight: 'bold', paddingVertical: 10 },
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.05)', marginVertical: 10 },
  contentInput: { color: '#D8B4FE', fontSize: 16, lineHeight: 24, minHeight: 150, paddingVertical: 10 },
  imagePreviewContainer: { marginTop: 10, marginBottom: 20, position: 'relative', alignSelf: 'flex-start' },
  previewImage: { width: 200, height: 150, borderRadius: 12 },
  removeImageBtn: { position: 'absolute', top: -10, right: -10, backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: 12 },
  sectionLabel: { color: '#D8B4FE', fontSize: 14, marginBottom: 12, marginTop: 20 },
  tagsContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  tagBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.05)', borderWidth: 1, borderColor: 'rgba(168, 85, 247, 0.3)' },
  tagBadgeActive: { backgroundColor: '#F472B6', borderColor: '#F472B6' },
  tagText: { color: '#A899C0', fontSize: 14 },
  tagTextActive: { color: '#FFF', fontWeight: 'bold' },
  toolbar: { flexDirection: 'row', paddingHorizontal: 20, paddingVertical: 15, backgroundColor: 'rgba(15, 15, 26, 0.95)', borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.05)', gap: 20 },
  toolBtn: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  toolText: { color: '#D8B4FE', fontSize: 14 }
});