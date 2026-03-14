import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, SafeAreaView, Image, ScrollView, Platform } from 'react-native';
import { COLORS, TYPOGRAPHY } from '../theme';

const HERITAGE_FRAMES = [
  { id: 'none', label: 'No Frame', color: 'transparent' },
  { id: 'sahel', label: 'Sahel Earth', color: COLORS.sahara },
  { id: 'ndebele', label: 'Ndebele Geo', color: COLORS.blueChef },
  { id: 'kente', label: 'Kente Weave', color: COLORS.accent },
];

export default function AvatarSetupScreen({ navigation }) {
  const [bio, setBio] = useState('');
  const [selectedFrame, setSelectedFrame] = useState('none');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
         <TouchableOpacity onPress={() => navigation.goBack()}>
           <Text style={styles.backBtnText}>← Back</Text>
         </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        <Text style={styles.title}>Your Digital Identity</Text>
        <Text style={styles.subtitle}>How will the village recognize you?</Text>

        <View style={styles.avatarSection}>
           <View style={[
              styles.avatarContainer, 
              selectedFrame !== 'none' && styles.avatarHasFrame,
              selectedFrame !== 'none' && { borderColor: HERITAGE_FRAMES.find(f => f.id === selectedFrame)?.color }
           ]}>
              <View style={styles.avatarPlaceholder}>
                 <Text style={styles.avatarIcon}>👤</Text>
                 <View style={styles.cameraBadge}>
                    <Text style={styles.cameraIcon}>📷</Text>
                 </View>
              </View>
           </View>
        </View>

        <View style={styles.frameSection}>
           <Text style={styles.sectionTitle}>Heritage Frame (Optional)</Text>
           <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.frameCarousel}>
              {HERITAGE_FRAMES.map(frame => (
                 <TouchableOpacity 
                   key={frame.id}
                   style={[styles.frameItem, selectedFrame === frame.id && styles.frameItemActive]}
                   onPress={() => setSelectedFrame(frame.id)}
                 >
                    <View style={[styles.framePreview, { borderColor: frame.color }]} />
                    <Text style={[styles.frameLabel, selectedFrame === frame.id && styles.frameLabelActive]}>
                       {frame.label}
                    </Text>
                 </TouchableOpacity>
              ))}
           </ScrollView>
        </View>

        <View style={styles.bioSection}>
           <View style={styles.bioHeader}>
              <Text style={styles.sectionTitle}>The Hustle (Bio)</Text>
              <Text style={styles.charCount}>{bio.length}/160</Text>
           </View>
           <TextInput
              style={styles.bioInput}
              multiline
              numberOfLines={4}
              maxLength={160}
              placeholder="What brings you to the village? Share your story..."
              placeholderTextColor={COLORS.textSecondary}
              value={bio}
              onChangeText={setBio}
              textAlignVertical="top"
           />
        </View>

      </ScrollView>

      <View style={styles.footer}>
         <TouchableOpacity 
            style={styles.skipBtn}
            onPress={() => navigation.navigate('Feed')}
         >
            <Text style={styles.skipBtnText}>Skip for now</Text>
         </TouchableOpacity>
         
         <TouchableOpacity 
            style={styles.primaryBtn}
            onPress={() => navigation.navigate('Feed')}
         >
            <Text style={styles.primaryBtnText}>Enter Village</Text>
         </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgPrimary,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 10,
    marginBottom: 20,
  },
  backBtnText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
  title: {
    ...TYPOGRAPHY.h1,
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  subtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    marginBottom: 40,
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  avatarContainer: {
    padding: 6,
    borderRadius: 100,
  },
  avatarHasFrame: {
    borderWidth: 4,
  },
  avatarPlaceholder: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: COLORS.bgSecondary,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  avatarIcon: {
    fontSize: 60,
  },
  cameraBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: COLORS.accent,
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: COLORS.bgPrimary,
  },
  cameraIcon: {
    fontSize: 16,
  },
  frameSection: {
    marginBottom: 40,
  },
  sectionTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
    marginBottom: 16,
  },
  frameCarousel: {
    marginHorizontal: -24,
    paddingHorizontal: 24,
  },
  frameItem: {
    alignItems: 'center',
    marginRight: 20,
    opacity: 0.6,
  },
  frameItemActive: {
    opacity: 1,
  },
  framePreview: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 3,
    backgroundColor: COLORS.bgSecondary,
    marginBottom: 8,
  },
  frameLabel: {
    ...TYPOGRAPHY.bodySmall,
    color: COLORS.textSecondary,
  },
  frameLabelActive: {
    color: COLORS.accent,
    fontWeight: '600',
  },
  bioSection: {
    marginBottom: 20,
  },
  bioHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  charCount: {
    ...TYPOGRAPHY.label,
    color: COLORS.textSecondary,
  },
  bioInput: {
    backgroundColor: COLORS.bgSecondary,
    borderRadius: 16,
    padding: 16,
    height: 120,
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
  },
  footer: {
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.bgPrimary,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -3 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
      },
      android: {
        elevation: 10,
      },
    }),
  },
  skipBtn: {
    padding: 16,
  },
  skipBtnText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  primaryBtn: {
    backgroundColor: COLORS.accent,
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 30,
  },
  primaryBtnText: {
    ...TYPOGRAPHY.h3,
    color: COLORS.white,
  },
});
