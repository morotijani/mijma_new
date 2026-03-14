import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { COLORS, TYPOGRAPHY } from '../theme';

const LANGUAGES = [
  'Swahili', 'Hausa', 'Yoruba', 'Igbo', 'Amharic', 'Zulu', 'Akan', 'Oromo', 'Somali', 'Other'
];

const REGIONS = [
  'West Africa', 'East Africa', 'Southern Africa', 'Central Africa', 'North Africa', 'Diaspora'
];

const HERITAGE_TAGS = {
  'West Africa': ['Yoruba', 'Igbo', 'Hausa', 'Akan', 'Wolof', 'Fula', 'Mande'],
  'East Africa': ['Kikuyu', 'Luo', 'Somali', 'Oromo', 'Amhara', 'Tigray'],
  'Southern Africa': ['Zulu', 'Xhosa', 'Shona', 'Sotho', 'Tswana'],
  'Central Africa': ['Kongo', 'Luba', 'Mongo', 'Fang'],
  'North Africa': ['Arab', 'Amazigh', 'Nubian'],
  'Diaspora': ['African American', 'Afro-Caribbean', 'Afro-Latino', 'Afro-European']
};

export default function IdentitySetupScreen({ navigation }) {
  const [step, setStep] = useState(1);
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);

  const toggleTag = (tag) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      if (selectedTags.length < 3) {
        setSelectedTags([...selectedTags, tag]);
      }
    }
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      navigation.navigate('AvatarSetup');
    }
  };

  const renderStepIndicator = () => (
    <View style={styles.stepIndicator}>
      <View style={[styles.stepDot, step >= 1 && styles.stepDotActive]} />
      <View style={styles.stepLine} />
      <View style={[styles.stepDot, step >= 2 && styles.stepDotActive]} />
      <View style={styles.stepLine} />
      <View style={[styles.stepDot, step >= 3 && styles.stepDotActive]} />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        
        <View style={styles.header}>
           <TouchableOpacity onPress={() => step > 1 ? setStep(step - 1) : navigation.goBack()}>
             <Text style={styles.backBtnText}>← Back</Text>
           </TouchableOpacity>
           {renderStepIndicator()}
           <View style={{width: 50}} />
        </View>

        <ScrollView style={styles.scrollArea} showsVerticalScrollIndicator={false}>
          {step === 1 && (
            <View style={styles.stepContent}>
              <Text style={styles.title}>What language represents you?</Text>
              <Text style={styles.subtitle}>Helps us curate your village feed.</Text>
              
              <View style={styles.grid}>
                {LANGUAGES.map(lang => (
                  <TouchableOpacity 
                    key={lang}
                    style={[styles.gridItem, selectedLanguage === lang && styles.gridItemActive]}
                    onPress={() => setSelectedLanguage(lang)}
                  >
                    <Text style={[styles.gridItemText, selectedLanguage === lang && styles.gridItemTextActive]}>{lang}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {step === 2 && (
            <View style={styles.stepContent}>
              <Text style={styles.title}>Where are your roots?</Text>
              <Text style={styles.subtitle}>Select your primary region.</Text>
              
              <View style={styles.grid}>
                {REGIONS.map(region => (
                  <TouchableOpacity 
                    key={region}
                    style={[styles.gridItem, selectedRegion === region && styles.gridItemActive]}
                    onPress={() => {
                        setSelectedRegion(region);
                        setSelectedTags([]); // Reset tags when region changes
                    }}
                  >
                    <Text style={[styles.gridItemText, selectedRegion === region && styles.gridItemTextActive]}>{region}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}

          {step === 3 && (
            <View style={styles.stepContent}>
              <Text style={styles.title}>Heritage Tags</Text>
              <Text style={styles.subtitle}>Select up to 3 tags for {selectedRegion}.</Text>
              
              <View style={styles.grid}>
                {HERITAGE_TAGS[selectedRegion]?.map(tag => (
                  <TouchableOpacity 
                    key={tag}
                    style={[styles.gridItem, selectedTags.includes(tag) && styles.gridItemActive]}
                    onPress={() => toggleTag(tag)}
                  >
                    <Text style={[styles.gridItemText, selectedTags.includes(tag) && styles.gridItemTextActive]}>{tag}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity 
            style={[
               styles.primaryBtn, 
               (step === 1 && !selectedLanguage) || (step === 2 && !selectedRegion) || (step === 3 && selectedTags.length === 0) ? styles.primaryBtnDisabled : null
            ]}
            disabled={(step === 1 && !selectedLanguage) || (step === 2 && !selectedRegion) || (step === 3 && selectedTags.length === 0)}
            onPress={handleNext}
          >
            <Text style={styles.primaryBtnText}>{step === 3 ? 'Complete Identity' : 'Continue'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgPrimary,
  },
  content: {
    flex: 1,
    padding: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
    marginTop: 10,
  },
  backBtnText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    width: 60,
  },
  stepIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stepDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.bgSecondary,
  },
  stepDotActive: {
    backgroundColor: COLORS.accent,
  },
  stepLine: {
    width: 20,
    height: 2,
    backgroundColor: COLORS.bgSecondary,
    marginHorizontal: 4,
  },
  scrollArea: {
    flex: 1,
  },
  stepContent: {
    flex: 1,
  },
  title: {
    ...TYPOGRAPHY.h1,
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  subtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    marginBottom: 30,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  gridItem: {
    backgroundColor: COLORS.bgSecondary,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  gridItemActive: {
    backgroundColor: 'rgba(203, 89, 60, 0.1)', // Light accent
    borderColor: COLORS.accent,
  },
  gridItemText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
  },
  gridItemTextActive: {
    color: COLORS.accent,
    fontWeight: '600',
  },
  footer: {
    paddingTop: 20,
  },
  primaryBtn: {
    backgroundColor: COLORS.accent,
    paddingVertical: 18,
    borderRadius: 30,
    alignItems: 'center',
  },
  primaryBtnDisabled: {
    opacity: 0.5,
  },
  primaryBtnText: {
    ...TYPOGRAPHY.h3,
    color: COLORS.white,
  },
});
