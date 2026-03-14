import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, SafeAreaView, FlatList, StatusBar, Platform } from 'react-native';
import { COLORS, TYPOGRAPHY } from '../theme';
import PostItem from '../components/PostItem';

// Mock Data
const MOCK_POSTS = [
  {
    id: '1',
    type: 'text',
    author: {
      displayName: 'Chioma Okafor',
      handle: 'chioma_o',
      frameId: 'sahel',
      isElder: false,
    },
    content: 'Just launched my new tech startup in Lagos! The hustle is real but the reward is greater. #NaijaTech',
    timeAgo: '2h',
    isMarketplace: false,
    likesCount: 142,
    commentsCount: 28,
  },
  {
    id: '2',
    type: 'vision',
    author: {
      displayName: 'Kofi Mensah',
      handle: 'kofi_creates',
      frameId: 'kente',
      isElder: true,
    },
    content: 'Back in Accra. The energy here is unmatched.',
    timeAgo: '5h',
    isMarketplace: false,
    likesCount: 890,
    commentsCount: 104,
  },
  {
    id: '3',
    type: 'voice',
    author: {
      displayName: 'Fatima Aliyu',
      handle: 'fatty_a',
      frameId: 'none',
      isElder: false,
    },
    content: '',
    timeAgo: '6h',
    isMarketplace: true,
    price: '₦25,000',
    likesCount: 56,
    commentsCount: 12,
  }
];

export default function FeedScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('Village');

  const renderHeader = () => (
    <View style={styles.header}>
       <Text style={styles.brandTitle}>Mijma</Text>
       <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.headerIconBtn}>
             <Text style={styles.headerIcon}>🔍</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerIconBtn}>
             <Text style={styles.headerIcon}>👤</Text>
          </TouchableOpacity>
       </View>
    </View>
  );

  const renderTabs = () => (
    <View style={styles.tabsContainer}>
       {['Village', 'My Roots', 'Hustle'].map(tab => (
          <TouchableOpacity 
             key={tab} 
             style={[styles.tab, activeTab === tab && styles.tabActive]}
             onPress={() => setActiveTab(tab)}
          >
             <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
                {tab}
             </Text>
          </TouchableOpacity>
       ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {renderHeader()}
      {renderTabs()}
      
      <FlatList
        data={MOCK_POSTS}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <PostItem post={item} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      {/* Floating Action Button for Composer */}
      <TouchableOpacity 
         style={styles.fab}
         onPress={() => navigation.navigate('Composer')}
      >
         <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgPrimary,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  brandTitle: {
    ...TYPOGRAPHY.h2,
    color: COLORS.accent,
    fontWeight: '800',
  },
  headerIcons: {
    flexDirection: 'row',
    gap: 16,
  },
  headerIconBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.bgSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerIcon: {
    fontSize: 18,
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  tab: {
    marginRight: 24,
    paddingVertical: 12,
    position: 'relative',
  },
  tabActive: {
    // Border bottom handled via pseudo-element manually in React Native
  },
  tabText: {
    ...TYPOGRAPHY.body,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  tabTextActive: {
    color: COLORS.textPrimary,
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: COLORS.accent,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  fabIcon: {
    fontSize: 32,
    color: COLORS.white,
    fontWeight: '300',
    lineHeight: 34,
  },
});
