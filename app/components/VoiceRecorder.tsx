import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Audio } from 'expo-av'; // Убедитесь, что импорт правильный
import { MaterialIcons } from '@expo/vector-icons';

interface VoiceRecorderProps {
  onRecordingComplete: (audioUri: string) => void;
}

export const VoiceRecorder: React.FC<VoiceRecorderProps> = ({ onRecordingComplete }) => {
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingDuration(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const startRecording = async () => {
    try {
      // Запрашиваем разрешения
      const permission = await Audio.requestPermissionsAsync();
      if (!permission.granted) {
        console.error('Permission not granted');
        return;
      }

      // Настраиваем аудио режим
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
        staysActiveInBackground: false,
        shouldDuckAndroid: true,
        playThroughEarpieceAndroid: false,
      });

      // Создаем запись
      const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );
      
      setRecording(recording);
      setIsRecording(true);
      setRecordingDuration(0);
    } catch (err) {
      console.error('Failed to start recording', err);
    }
  };

  const stopRecording = async () => {
    if (!recording) return;

    setIsRecording(false);

    try {
      await recording.stopAndUnloadAsync();
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
      });
      
      const uri = recording.getURI();
      
      if (uri) {
        onRecordingComplete(uri);
      }
    } catch (err) {
      console.error('Failed to stop recording', err);
    } finally {
      setRecording(null);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={isRecording ? stopRecording : startRecording}
        style={[styles.recordButton, isRecording && styles.recordingButton]}
      >
        <MaterialIcons
          name={isRecording ? 'stop' : 'mic'}
          size={28}
          color="white"
        />
      </TouchableOpacity>
      
      {isRecording && (
        <Text style={styles.durationText}>
          {formatTime(recordingDuration)}
        </Text>
      )}
      
      {!isRecording && recordingDuration > 0 && (
        <Text style={styles.infoText}>
          Запись завершена ({formatTime(recordingDuration)})
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 20,
    padding: 25,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    shadowColor: '#8A4FFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  recordButton: {
    backgroundColor: '#8A4FFF',
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#6B2FCC',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  recordingButton: {
    backgroundColor: '#FF6B8B',
  },
  durationText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FF6B8B',
    marginBottom: 8,
    fontFamily: 'System',
  },
  infoText: {
    fontSize: 15,
    color: '#6D6B75',
    textAlign: 'center',
    fontFamily: 'System',
  },
});
// const styles = StyleSheet.create({
//   container: {
//     alignItems: 'center',
//     marginVertical: 16,
//     padding: 16,
//     backgroundColor: 'white',
//     borderRadius: 12,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 2,
//   },
//   recordButton: {
//     backgroundColor: '#007AFF',
//     width: 70,
//     height: 70,
//     borderRadius: 35,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 12,
//   },
//   recordingButton: {
//     backgroundColor: '#FF3B30',
//   },
//   durationText: {
//     fontSize: 18,
//     fontWeight: '600',
//     color: '#FF3B30',
//     marginBottom: 4,
//   },
//   infoText: {
//     fontSize: 14,
//     color: '#666',
//     textAlign: 'center',
//   },
// });