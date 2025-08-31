import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Audio } from 'expo-av'; // Правильный импорт
import { Note } from './../types';

interface NoteCardProps {
  note: Note;
  onDelete: (id: string) => void;
}

export const NoteCard: React.FC<NoteCardProps> = ({ note, onDelete }) => {
  const playAudio = async () => {
    if (note.type === 'voice' && note.audioUri) {
      try {
        console.log('Playing audio:', note.audioUri);
        const { sound } = await Audio.Sound.createAsync(
          { uri: note.audioUri },
          { shouldPlay: true }
        );
        
        // Обработка завершения воспроизведения
        sound.setOnPlaybackStatusUpdate((status) => {
          if (status.isLoaded && status.didJustFinish) {
            sound.unloadAsync();
          }
        });

        // Автоматическая выгрузка звука через 30 секунд на всякий случай
        setTimeout(() => {
          sound.unloadAsync();
        }, 30000);

      } catch (error) {
        console.error('Error playing audio:', error);
      }
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.date}>
          {formatDate(note.createdAt)}
        </Text>
        <TouchableOpacity onPress={() => onDelete(note.id)} style={styles.deleteButton}>
          <MaterialIcons name="delete-outline" size={20} color="#FF3B30" />
        </TouchableOpacity>
      </View>

      {note.type === 'text' ? (
        <Text style={styles.content}>{note.content}</Text>
      ) : (
        <TouchableOpacity onPress={playAudio} style={styles.audioButton}>
          <MaterialIcons name="play-circle-filled" size={32} color="#007AFF" />
          <Text style={styles.audioText}>Воспроизвести аудио</Text>
        </TouchableOpacity>
      )}

      {note.tags.length > 0 && (
        <View style={styles.tags}>
          {note.tags.map(tag => (
            <Text key={tag} style={styles.tag}>#{tag}</Text>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    marginVertical: 10,
    borderRadius: 20,
    shadowColor: '#8A4FFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: '#B18AFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  date: {
    color: '#6D6B75',
    fontSize: 13,
    fontFamily: 'System',
  },
  deleteButton: {
    padding: 6,
    backgroundColor: '#FFEBEE',
    borderRadius: 15,
  },
  content: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 15,
    color: '#2D2B35',
    fontFamily: 'System',
  },
  audioButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    padding: 15,
    backgroundColor: '#F3EFFF',
    borderRadius: 15,
  },
  audioText: {
    marginLeft: 12,
    color: '#8A4FFF',
    fontSize: 16,
    fontWeight: '500',
    fontFamily: 'System',
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    color: '#8A4FFF',
    fontSize: 13,
    backgroundColor: '#F3EFFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    fontFamily: 'System',
    fontWeight: '500',
  },
});
// const styles = StyleSheet.create({
//   card: {
//     backgroundColor: 'white',
//     padding: 16,
//     marginVertical: 8,
//     borderRadius: 12,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 2,
//   },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 12,
//   },
//   date: {
//     color: '#666',
//     fontSize: 12,
//     fontFamily: 'System',
//   },
//   deleteButton: {
//     padding: 4,
//   },
//   content: {
//     fontSize: 16,
//     lineHeight: 22,
//     marginBottom: 12,
//     color: '#2c3e50',
//     fontFamily: 'System',
//   },
//   audioButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 12,
//     padding: 8,
//     backgroundColor: '#f0f8ff',
//     borderRadius: 8,
//   },
//   audioText: {
//     marginLeft: 12,
//     color: '#007AFF',
//     fontSize: 16,
//     fontWeight: '500',
//     fontFamily: 'System',
//   },
//   tags: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     gap: 6,
//   },
//   tag: {
//     color: '#007AFF',
//     fontSize: 12,
//     backgroundColor: '#E8F4FD',
//     paddingHorizontal: 8,
//     paddingVertical: 4,
//     borderRadius: 12,
//     fontFamily: 'System',
//   },
// });