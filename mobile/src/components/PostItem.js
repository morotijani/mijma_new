import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Image, Platform, Linking } from 'react-native';
import { COLORS, TYPOGRAPHY } from '../theme';

export default function PostItem({ post, onLike, onRepost, onShare }) {
  const { author, content, type, timeAgo, isMarketplace, price, likesCount, commentsCount } = post;
  
  // Safe extraction for both API structure and Mock structure
  const authorName = author?.displayName || author?.User?.displayName || author?.Profile?.displayName || 'Villager';
  const authorHandle = author?.handle || author?.Profile?.handle || '-';
  const authorFrame = author?.frameId || author?.Profile?.frameId || 'none';
  const phoneNumber = author?.User?.phone || '';
  
  const handleWhatsAppChat = () => {
    if (!phoneNumber) {
      alert('Phone number not available for this seller yet.');
      return;
    }
    const msg = `Hi, I'm interested in your item (${price}) on Mijma:`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(msg)}`;
    Linking.openURL(url).catch(() => {
       alert('Make sure WhatsApp is installed on your device');
    });
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.authorArea}>
           <View style={[
              styles.avatarContainer, 
              authorFrame !== 'none' && styles.avatarHasFrame,
              authorFrame === 'sahel' && { borderColor: COLORS.sahara },
              authorFrame === 'ndebele' && { borderColor: COLORS.blueChef },
              authorFrame === 'kente' && { borderColor: COLORS.accent },
           ]}>
              <View style={styles.avatarPlaceholder}>
                 <Text style={styles.avatarIcon}>{authorName.charAt(0)}</Text>
              </View>
           </View>
           <View style={styles.authorInfo}>
              <View style={styles.nameRow}>
                 <Text style={styles.displayName}>{authorName}</Text>
                 {author?.isElder && <Text style={styles.verifiedBadge}>✓</Text>}
              </View>
              <Text style={styles.handle}>@{authorHandle}</Text>
           </View>
        </View>
        <Text style={styles.timeAgo}>{timeAgo}</Text>
      </View>

      {/* Content based on type */}
      <View style={styles.contentArea}>
         {type === 'text' && (
            <Text style={styles.textContent}>{content}</Text>
         )}

         {type === 'vision' && (
            <View>
               <Text style={styles.textContent}>{content}</Text>
               <View style={styles.mediaPlaceholder}>
                  <Text style={styles.mediaIcon}>📸</Text>
                  <Text style={styles.mediaText}>Image/Video Content</Text>
               </View>
            </View>
         )}

         {type === 'voice' && (
            <View style={styles.voiceNoteContainer}>
               <View style={styles.playBtn}>
                  <Text style={styles.playIcon}>▶</Text>
               </View>
               <View style={styles.waveform}>
                 {/* Visual waveform mockup */}
                 {[...Array(15)].map((_, i) => (
                    <View key={i} style={[
                       styles.waveBar, 
                       { height: 10 + Math.random() * 20 }
                    ]} />
                 ))}
               </View>
               <Text style={styles.duration}>0:45</Text>
            </View>
         )}
      </View>

      {/* Marketplace Hustle Tag */}
      {isMarketplace && (
         <View style={styles.hustleContainer}>
            <View style={styles.hustleInfo}>
               <Text style={styles.hustleLabel}>HUSTLE / ITEM</Text>
               <Text style={styles.hustlePrice}>{price}</Text>
            </View>
            <TouchableOpacity style={styles.buyBtn} onPress={handleWhatsAppChat}>
               <Text style={styles.buyBtnText}>Message on WhatsApp</Text>
            </TouchableOpacity>
         </View>
      )}

      {/* Action Footer */}
      <View style={styles.footer}>
         <TouchableOpacity style={styles.actionBtn}>
            <Text style={styles.actionIcon}>💬</Text>
            <Text style={styles.actionCount}>{commentsCount}</Text>
         </TouchableOpacity>
         
         <TouchableOpacity style={styles.actionBtn} onPress={onRepost}>
            <Text style={styles.actionIcon}>🔄</Text>
            <Text style={styles.actionCount}>12</Text>
         </TouchableOpacity>
         
         <TouchableOpacity style={styles.actionBtn} onPress={onLike}>
            <Text style={styles.actionIcon}>❤️</Text>
            <Text style={styles.actionCount}>{likesCount}</Text>
         </TouchableOpacity>
         
         <TouchableOpacity style={styles.actionBtn} onPress={onShare}>
            <Text style={styles.actionIcon}>📤</Text>
         </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.bgPrimary,
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  authorArea: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    marginRight: 10,
    borderRadius: 24,
  },
  avatarHasFrame: {
    padding: 3,
    borderWidth: 2,
  },
  avatarPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.bgSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarIcon: {
    fontSize: 20,
  },
  authorInfo: {
    justifyContent: 'center',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  displayName: {
    ...TYPOGRAPHY.h3,
    fontSize: 16,
    color: COLORS.textPrimary,
  },
  verifiedBadge: {
    color: '#007AFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  handle: {
    ...TYPOGRAPHY.bodySmall,
    color: COLORS.textSecondary,
  },
  timeAgo: {
    ...TYPOGRAPHY.bodySmall,
    color: COLORS.textSecondary,
  },
  contentArea: {
    marginBottom: 12,
  },
  textContent: {
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
    lineHeight: 22,
    marginBottom: 8,
  },
  mediaPlaceholder: {
    width: '100%',
    height: 200,
    backgroundColor: COLORS.bgSecondary,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  mediaIcon: {
    fontSize: 40,
    marginBottom: 8,
  },
  mediaText: {
    ...TYPOGRAPHY.bodySmall,
    color: COLORS.textSecondary,
  },
  voiceNoteContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.bgSecondary,
    padding: 12,
    borderRadius: 24,
    marginTop: 8,
  },
  playBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  playIcon: {
    color: COLORS.white,
    marginLeft: 3,
  },
  waveform: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: 30,
    gap: 3,
  },
  waveBar: {
    width: 3,
    backgroundColor: COLORS.accent,
    borderRadius: 2,
    opacity: 0.7,
  },
  duration: {
    ...TYPOGRAPHY.bodySmall,
    color: COLORS.textSecondary,
    marginLeft: 12,
    fontWeight: '600',
  },
  hustleContainer: {
    backgroundColor: 'rgba(37, 211, 102, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(37, 211, 102, 0.2)',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  hustleLabel: {
    ...TYPOGRAPHY.label,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  hustlePrice: {
    ...TYPOGRAPHY.h3,
    fontSize: 16,
    color: COLORS.textPrimary,
  },
  buyBtn: {
    backgroundColor: '#25D366', // WhatsApp Green
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  buyBtnText: {
    ...TYPOGRAPHY.bodySmall,
    fontWeight: '600',
    color: COLORS.white,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 40,
    marginTop: 4,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionIcon: {
    fontSize: 18,
    color: COLORS.textSecondary,
  },
  actionCount: {
    ...TYPOGRAPHY.bodySmall,
    color: COLORS.textSecondary,
  },
});
