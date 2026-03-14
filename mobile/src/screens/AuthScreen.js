import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform } from 'react-native';
import { COLORS, TYPOGRAPHY } from '../theme';

export default function AuthScreen({ route, navigation }) {
  const { mode = 'login' } = route.params || {};
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '']);

  const handleContinue = () => {
    if (!otpSent) {
      setOtpSent(true);
    } else {
      // Navigate to next screen based on mode
      if (mode === 'signup') {
        navigation.navigate('IdentitySetup');
      } else {
        navigation.navigate('Feed');
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backBtnText}>← Back</Text>
        </TouchableOpacity>

        <View style={styles.header}>
          <Text style={styles.title}>{mode === 'login' ? 'Welcome Back' : 'Join the Village'}</Text>
          <Text style={styles.subtitle}>
            {!otpSent 
              ? 'Enter your phone number to continue' 
              : `We sent a code to +234 ${phoneNumber}`}
          </Text>
        </View>

        {!otpSent ? (
          <View style={styles.inputContainer}>
            <View style={styles.phoneInputArea}>
              <View style={styles.countryCode}>
                <Text style={styles.countryCodeText}>+234</Text>
              </View>
              <TextInput
                style={styles.phoneInput}
                placeholder="Phone Number"
                placeholderTextColor={COLORS.textSecondary}
                keyboardType="phone-pad"
                value={phoneNumber}
                onChangeText={setPhoneNumber}
              />
            </View>
            <TouchableOpacity style={styles.whatsappBtn}>
              <Text style={styles.whatsappBtnText}>Send via WhatsApp</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.inputContainer}>
            <View style={styles.otpArea}>
              {[0, 1, 2, 3].map((index) => (
                <TextInput
                  key={index}
                  style={styles.otpInput}
                  maxLength={1}
                  keyboardType="number-pad"
                  value={otp[index]}
                  onChangeText={(text) => {
                    const newOtp = [...otp];
                    newOtp[index] = text;
                    setOtp(newOtp);
                  }}
                />
              ))}
            </View>
            <TouchableOpacity style={styles.resendBtn}>
              <Text style={styles.resendText}>Resend Code</Text>
            </TouchableOpacity>
          </View>
        )}

        <View style={styles.footer}>
          {!otpSent && (
            <View style={styles.socialArea}>
              <Text style={styles.dividerText}>OR CONTINUE WITH</Text>
              <View style={styles.socialRow}>
                <TouchableOpacity style={styles.socialBtn}>
                  <Text style={styles.socialBtnText}>G</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialBtn}>
                  <Text style={styles.socialBtnText}>f</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          <TouchableOpacity 
            style={[styles.primaryBtn, (!phoneNumber && !otpSent) ? styles.primaryBtnDisabled : null]}
            disabled={!phoneNumber && !otpSent}
            onPress={handleContinue}
          >
            <Text style={styles.primaryBtnText}>{!otpSent ? 'Continue' : 'Verify & Enter'}</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bgPrimary,
  },
  keyboardView: {
    flex: 1,
    padding: 24,
  },
  backBtn: {
    marginTop: 10,
    marginBottom: 30,
  },
  backBtnText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
  },
  header: {
    marginBottom: 40,
  },
  title: {
    ...TYPOGRAPHY.h1,
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  subtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
  },
  inputContainer: {
    flex: 1,
  },
  phoneInputArea: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  countryCode: {
    backgroundColor: COLORS.bgSecondary,
    height: 60,
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
    borderRightWidth: 1,
    borderRightColor: 'rgba(0,0,0,0.05)',
  },
  countryCodeText: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
  },
  phoneInput: {
    flex: 1,
    backgroundColor: COLORS.bgSecondary,
    height: 60,
    paddingHorizontal: 16,
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
    borderTopRightRadius: 12,
    borderBottomRightRadius: 12,
  },
  whatsappBtn: {
    alignSelf: 'flex-start',
  },
  whatsappBtnText: {
    ...TYPOGRAPHY.bodySmall,
    color: '#25D366', // WhatsApp Green
    fontWeight: '600',
  },
  otpArea: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  otpInput: {
    width: 60,
    height: 70,
    backgroundColor: COLORS.bgSecondary,
    borderRadius: 12,
    textAlign: 'center',
    ...TYPOGRAPHY.h1,
    color: COLORS.textPrimary,
  },
  resendBtn: {
    alignSelf: 'center',
    marginTop: 10,
  },
  resendText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
  },
  footer: {
    marginTop: 'auto',
    paddingBottom: 20,
  },
  socialArea: {
    alignItems: 'center',
    marginBottom: 40,
  },
  dividerText: {
    ...TYPOGRAPHY.label,
    color: COLORS.textSecondary,
    marginBottom: 20,
  },
  socialRow: {
    flexDirection: 'row',
    gap: 20,
  },
  socialBtn: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.bgSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  socialBtnText: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textPrimary,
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
