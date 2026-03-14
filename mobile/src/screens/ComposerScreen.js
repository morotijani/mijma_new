import React, { useState, useRef, useEffect } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, SafeAreaView, Platform, KeyboardAvoidingView } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Audio } from 'expo-av';
import { COLORS, TYPOGRAPHY } from '../theme';

export default function ComposerScreen({ navigation }) {
  const [format, setFormat] = useState('text'); // text, vision, voice
  const [content, setContent] = useState('');
  
  // Camera State
  const [facing, setFacing] = useState('back');
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef(null);
  
  // Audio State
  const [recording, setRecording] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);

  // Timer for audio
  useEffect(() => {
    let interval;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const toggleCameraFacing = () => {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  };

  const startRecording = async () => {
    try {
      const permission = await Audio.requestPermissionsAsync();
      if (permission.status === 'granted') {
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: true,
          playsInSilentModeIOS: true,
        });
        const { recording } = await Audio.Recording.createAsync(
          Audio.RecordingOptionsPresets.HIGH_QUALITY
        );
        setRecording(recording);
        setIsRecording(true);
        setRecordingTime(0);
      }
    } catch (err) {
      console.error('Failed to start recording', err);
    }
  };

  const stopRecording = async () => {
    setRecording(undefined);
    setIsRecording(false);
    await recording.stopAndUnloadAsync();
    await Audio.setAudioModeAsync({
      allowsRecordingIOS: false,
    });
    const uri = recording.getURI();
    console.log('Recording stopped and stored at', uri);
  };

  const handlePublish = () => {
    // Mock publish
    navigation.goBack();
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.iconText}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Share with the Village</Text>
        <TouchableOpacity 
           style={[styles.publishBtn, (!content && format === 'text') && styles.publishBtnDisabled]}
           disabled={!content && format === 'text'}
           onPress={handlePublish}
        >
           <Text style={styles.publishBtnText}>Post</Text>
        </TouchableOpacity>
      </View>

      {/* Format Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity 
          style={styles.tab} 
          onPress={() => setFormat('text')}
        >
          <Text style={[styles.tabText, format === 'text' && styles.tabTextActive]}>📝 Text</Text>
          {format === 'text' && <View style={styles.activeIndicator} />}
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.tab} 
          onPress={() => setFormat('vision')}
        >
          <Text style={[styles.tabText, format === 'vision' && styles.tabTextActive]}>📸 Vision</Text>
          {format === 'vision' && <View style={styles.activeIndicator} />}
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.tab} 
          onPress={() => setFormat('voice')}
        >
          <Text style={[styles.tabText, format === 'voice' && styles.tabTextActive]}>🎙️ Voice</Text>
          {format === 'voice' && <View style={styles.activeIndicator} />}
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={styles.contentArea}
      >
        {/* Text Mode */}
        {format === 'text' && (
          <TextInput
            style={styles.textInput}
            multiline
            placeholder="What's happening in your village?"
            placeholderTextColor={COLORS.textSecondary}
            value={content}
            onChangeText={setContent}
            autoFocus
          />
        )}

        {/* Vision (Camera) Mode */}
        {format === 'vision' && (
          <View style={styles.visionStage}>
            {!permission ? (
               <View style={styles.permissionBox}><Text>Requesting permission...</Text></View>
            ) : !permission.granted ? (
               <View style={styles.permissionBox}>
                  <Text style={styles.permissionText}>We need your permission to show the camera</Text>
                  <TouchableOpacity style={styles.publishBtn} onPress={requestPermission}>
                     <Text style={styles.publishBtnText}>Grant Permission</Text>
                  </TouchableOpacity>
               </View>
            ) : (
               <View style={styles.cameraWrapper}>
                  <CameraView style={styles.camera} facing={facing} ref={cameraRef}>
                    <View style={styles.cameraControls}>
                      <TouchableOpacity style={styles.flipBtn} onPress={toggleCameraFacing}>
                        <Text style={styles.flipIcon}>🔄</Text>
                      </TouchableOpacity>
                      <TouchableOpacity style={styles.captureBtn}>
                        <View style={styles.captureInner} />
                      </TouchableOpacity>
                      <View style={{ width: 44 }} /> {/* Spacer */}
                    </View>
                  </CameraView>
               </View>
            )}
          </View>
        )}

        {/* Voice Mode */}
        {format === 'voice' && (
          <View style={styles.voiceStage}>
             <Text style={styles.griotIcon}>🗣️</Text>
             <Text style={styles.voiceTitle}>Share a Voice Note</Text>
             <Text style={styles.voiceSubtitle}>Audio tweets play directly in the feed.</Text>
             
             <TouchableOpacity 
                style={[styles.recordBtn, isRecording && styles.recordingActive]}
                onPress={isRecording ? stopRecording : startRecording}
             >
                <Text style={styles.recordIcon}>{isRecording ? '⏹' : '🎙️'}</Text>
             </TouchableOpacity>

             {isRecording && (
                <Text style={styles.timerText}>{formatTime(recordingTime)}</Text>
             )}
          </View>
        )}
      </KeyboardAvoidingView>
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
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  iconBtn: {
    padding: 8,
  },
  iconText: {
    fontSize: 20,
    color: COLORS.textPrimary,
  },
  headerTitle: {
    ...TYPOGRAPHY.h3,
    fontSize: 18,
    color: COLORS.textPrimary,
  },
  publishBtn: {
    backgroundColor: COLORS.accent,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  publishBtnDisabled: {
    opacity: 0.5,
  },
  publishBtnText: {
    ...TYPOGRAPHY.bodySmall,
    fontWeight: '700',
    color: COLORS.white,
  },
  tabsContainer: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
    position: 'relative',
  },
  tabText: {
    ...TYPOGRAPHY.body,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  tabTextActive: {
    color: COLORS.accent,
  },
  activeIndicator: {
    position: 'absolute',
    bottom: 0,
    width: '40%',
    height: 3,
    backgroundColor: COLORS.accent,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
  },
  contentArea: {
    flex: 1,
  },
  textInput: {
    flex: 1,
    padding: 24,
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
    textAlignVertical: 'top',
  },
  visionStage: {
    flex: 1,
    backgroundColor: COLORS.black,
  },
  permissionBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  permissionText: {
    ...TYPOGRAPHY.body,
    color: COLORS.white,
    textAlign: 'center',
    marginBottom: 20,
  },
  cameraWrapper: {
    flex: 1,
    borderRadius: 24,
    overflow: 'hidden',
    margin: 16,
  },
  camera: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  cameraControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
    paddingBottom: 40,
  },
  flipBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  flipIcon: {
    fontSize: 20,
    color: COLORS.white,
  },
  captureBtn: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 4,
    borderColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureInner: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: COLORS.white,
  },
  voiceStage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  griotIcon: {
    fontSize: 60,
    marginBottom: 20,
  },
  voiceTitle: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  voiceSubtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
    marginBottom: 40,
    textAlign: 'center',
  },
  recordBtn: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: { shadowColor: COLORS.accent, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 10 },
      android: { elevation: 12 },
    }),
  },
  recordingActive: {
    backgroundColor: '#ff3b30',
    borderRadius: 24,
    ...Platform.select({
      ios: { shadowColor: '#ff3b30' },
    }),
  },
  recordIcon: {
    fontSize: 36,
    color: COLORS.white,
  },
  timerText: {
    marginTop: 24,
    ...TYPOGRAPHY.h1,
    color: '#ff3b30',
  },
});
