import React, { useState } from 'react';
import { View, ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { NoteCard } from './components/NoteCard';
import { VoiceRecorder } from './components/VoiceRecorder';
import { TextNoteInput } from './components/TextNoteInput'; // Новый компонент
import { TagInput } from './components/TagInput';
import { useNotes } from './hooks/useNotes';
import { CreateNote } from './types';

const COLORS = {
  primary: '#8A4FFF',
  primaryLight: '#B18AFF',
  primaryDark: '#6B2FCC',
  background: '#F5F0FF',
  surface: '#FFFFFF',
  text: '#2D2B35',
  textSecondary: '#6D6B75',
  accent: '#FF6B8B',
  success: '#4CD964',
  danger: '#FF3B30',
};

export default function HomeScreen() {
  const [currentTags, setCurrentTags] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<'text' | 'voice'>('text');
  
  const { notes, addNote, deleteNote, selectedTag, setSelectedTag, getAllTags } = useNotes();

  const handleTextSubmit = (content: string) => {
    if (content.trim()) {
      const newNote: CreateNote = {
        content: content.trim(),
        type: 'text',
        tags: currentTags,
      };
      addNote(newNote);
      setCurrentTags([]);
    }
  };

  const handleVoiceRecordComplete = (audioUri: string) => {
    const newNote: CreateNote = {
      content: 'Голосовая заметка',
      type: 'voice',
      audioUri,
      tags: currentTags,
    };
    addNote(newNote);
    setCurrentTags([]);
  };

  const allTags = getAllTags();

  return (
    <View style={styles.container}>
      {/* Заголовок с градиентом */}
      <View style={styles.header}>
        <Text style={styles.title}>💡 Мои Идеи</Text>
        <Text style={styles.subtitle}>Записывай мысли мгновенно</Text>
      </View>
      
      {/* Табы для переключения между текстом и голосом */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'text' && styles.activeTab]}
          onPress={() => setActiveTab('text')}
        >
          <Text style={[styles.tabText, activeTab === 'text' && styles.activeTabText]}>
            ✏️ Текст
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'voice' && styles.activeTab]}
          onPress={() => setActiveTab('voice')}
        >
          <Text style={[styles.tabText, activeTab === 'voice' && styles.activeTabText]}>
            🎤 Голос
          </Text>
        </TouchableOpacity>
      </View>

      {/* Контент в зависимости от активной вкладки */}
      {activeTab === 'text' ? (
        <TextNoteInput 
          onSubmit={handleTextSubmit}
          currentTags={currentTags}
          onTagsChange={setCurrentTags}
          tagSuggestions={allTags}
        />
      ) : (
        <View style={styles.voiceSection}>
          <VoiceRecorder onRecordingComplete={handleVoiceRecordComplete} />
          <TagInput
            selectedTags={currentTags}
            onTagsChange={setCurrentTags}
            suggestions={allTags}
          />
        </View>
      )}

      {/* Фильтр по тегам */}
      {allTags.length > 0 && (
        <View style={styles.filterContainer}>
          <Text style={styles.filterTitle}>🏷️ Фильтр по тегам:</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tagsFilter}>
            <TouchableOpacity
              style={[styles.filterTag, !selectedTag && styles.activeFilterTag]}
              onPress={() => setSelectedTag(null)}
            >
              <Text style={!selectedTag ? styles.activeFilterTagText : styles.filterTagText}>
                Все
              </Text>
            </TouchableOpacity>
            {allTags.map(tag => (
              <TouchableOpacity
                key={tag}
                style={[styles.filterTag, selectedTag === tag && styles.activeFilterTag]}
                onPress={() => setSelectedTag(selectedTag === tag ? null : tag)}
              >
                <Text style={selectedTag === tag ? styles.activeFilterTagText : styles.filterTagText}>
                  #{tag}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Список заметок */}
      <ScrollView style={styles.notesList} contentContainerStyle={styles.notesContent}>
        {notes.map(note => (
          <NoteCard key={note.id} note={note} onDelete={deleteNote} />
        ))}
        
        {notes.length === 0 && (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>🌙 Заметок пока нет</Text>
            <Text style={styles.emptySubtext}>
              {activeTab === 'text' 
                ? 'Напишите свою первую идею выше!' 
                : 'Запишите голосовую заметку или переключитесь на текст'
              }
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 20,
    paddingTop: 60,
  },
  header: {
    marginBottom: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
    textAlign: 'center',
    marginBottom: 8,
    fontFamily: 'System',
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    fontFamily: 'System',
  },
  tabs: {
    flexDirection: 'row',
    marginBottom: 25,
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: COLORS.primaryDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  tab: {
    flex: 1,
    padding: 18,
    alignItems: 'center',
    backgroundColor: COLORS.surface,
  },
  activeTab: {
    backgroundColor: COLORS.primary,
  },
  tabText: {
    color: COLORS.textSecondary,
    fontWeight: '600',
    fontSize: 16,
    fontFamily: 'System',
  },
  activeTabText: {
    color: COLORS.surface,
  },
  voiceSection: {
    marginBottom: 25,
  },
  filterContainer: {
    marginBottom: 25,
  },
  filterTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    color: COLORS.primaryDark,
    fontFamily: 'System',
  },
  tagsFilter: {
    maxHeight: 45,
  },
  filterTag: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 2,
    borderColor: COLORS.primaryLight,
    shadowColor: COLORS.primaryLight,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 1,
  },
  activeFilterTag: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterTagText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '500',
    fontFamily: 'System',
  },
  activeFilterTagText: {
    color: COLORS.surface,
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'System',
  },
  notesList: {
    flex: 1,
  },
  notesContent: {
    paddingBottom: 30,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 50,
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    marginTop: 20,
    shadowColor: COLORS.primaryLight,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
  },
  emptyText: {
    fontSize: 20,
    color: COLORS.primary,
    marginBottom: 12,
    fontWeight: '600',
    fontFamily: 'System',
  },
  emptySubtext: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    fontFamily: 'System',
  },
});


// import React, { useState } from 'react';
// import { View, TextInput, ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';
// import { NoteCard } from './components/NoteCard';
// import { VoiceRecorder } from './components/VoiceRecorder';
// import { TagInput } from './components/TagInput';
// import { useNotes } from './hooks/useNotes';
// import { CreateNote } from './types';

// const COLORS = {
//   primary: '#8A4FFF',
//   primaryLight: '#B18AFF',
//   primaryDark: '#6B2FCC',
//   background: '#F5F0FF',
//   surface: '#FFFFFF',
//   text: '#2D2B35',
//   textSecondary: '#6D6B75',
//   accent: '#FF6B8B',
//   success: '#4CD964',
//   danger: '#FF3B30',
//   gradientStart: '#D6C2FF',
//   gradientEnd: '#E8DEFF',
// };

// export default function HomeScreen() {
//   const [textInput, setTextInput] = useState('');
//   const [currentTags, setCurrentTags] = useState<string[]>([]);
//   const [activeTab, setActiveTab] = useState<'text' | 'voice'>('text');
  
//   const { notes, addNote, deleteNote, selectedTag, setSelectedTag, getAllTags } = useNotes();

//   const handleTextSubmit = () => {
//     if (textInput.trim()) {
//       const newNote: CreateNote = {
//         content: textInput.trim(),
//         type: 'text',
//         tags: currentTags,
//       };
//       addNote(newNote);
//       setTextInput('');
//       setCurrentTags([]);
//     }
//   };

//   const handleVoiceRecordComplete = (audioUri: string) => {
//     const newNote: CreateNote = {
//       content: 'Голосовая заметка',
//       type: 'voice',
//       audioUri,
//       tags: currentTags,
//     };
//     addNote(newNote);
//     setCurrentTags([]);
//   };

//   const allTags = getAllTags();

//   return (
//     <View style={styles.container}>
//       {/* Заголовок с градиентом */}
//       <View style={styles.header}>
//         <Text style={styles.title}>💡 Мои Идеи</Text>
//         <Text style={styles.subtitle}>Записывай мысли мгновенно</Text>
//       </View>
      
//       {/* Табы для переключения между текстом и голосом */}
//       <View style={styles.tabs}>
//         <TouchableOpacity
//           style={[styles.tab, activeTab === 'text' && styles.activeTab]}
//           onPress={() => setActiveTab('text')}
//         >
//           <Text style={[styles.tabText, activeTab === 'text' && styles.activeTabText]}>
//             ✏️ Текст
//           </Text>
//         </TouchableOpacity>
//         <TouchableOpacity
//           style={[styles.tab, activeTab === 'voice' && styles.activeTab]}
//           onPress={() => setActiveTab('voice')}
//         >
//           <Text style={[styles.tabText, activeTab === 'voice' && styles.activeTabText]}>
//             🎤 Голос
//           </Text>
//         </TouchableOpacity>
//       </View>

//       {/* Поле для ввода текста */}
//       {activeTab === 'text' && (
//         <View style={styles.inputContainer}>
//           <TextInput
//             value={textInput}
//             onChangeText={setTextInput}
//             placeholder="Введите вашу идею..."
//             placeholderTextColor={COLORS.textSecondary}
//             multiline
//             style={styles.textInput}
//             onSubmitEditing={handleTextSubmit}
//             returnKeyType="done"
//           />
//           <View style={styles.inputBorder} />
//         </View>
//       )}

//       {/* Голосовой рекордер */}
//       {activeTab === 'voice' && (
//         <VoiceRecorder onRecordingComplete={handleVoiceRecordComplete} />
//       )}

//       {/* Ввод тегов */}
//       <TagInput
//         selectedTags={currentTags}
//         onTagsChange={setCurrentTags}
//         suggestions={allTags}
//       />

//       {/* Кнопка отправки для текста */}
//       {activeTab === 'text' && textInput.trim() && (
//         <TouchableOpacity style={styles.submitButton} onPress={handleTextSubmit}>
//           <Text style={styles.submitButtonText}>💾 Сохранить</Text>
//         </TouchableOpacity>
//       )}

//       {/* Фильтр по тегам */}
//       {allTags.length > 0 && (
//         <View style={styles.filterContainer}>
//           <Text style={styles.filterTitle}>🏷️ Фильтр по тегам:</Text>
//           <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tagsFilter}>
//             <TouchableOpacity
//               style={[styles.filterTag, !selectedTag && styles.activeFilterTag]}
//               onPress={() => setSelectedTag(null)}
//             >
//               <Text style={!selectedTag ? styles.activeFilterTagText : styles.filterTagText}>
//                 Все
//               </Text>
//             </TouchableOpacity>
//             {allTags.map(tag => (
//               <TouchableOpacity
//                 key={tag}
//                 style={[styles.filterTag, selectedTag === tag && styles.activeFilterTag]}
//                 onPress={() => setSelectedTag(selectedTag === tag ? null : tag)}
//               >
//                 <Text style={selectedTag === tag ? styles.activeFilterTagText : styles.filterTagText}>
//                   #{tag}
//                 </Text>
//               </TouchableOpacity>
//             ))}
//           </ScrollView>
//         </View>
//       )}

//       {/* Список заметок */}
//       <ScrollView style={styles.notesList} contentContainerStyle={styles.notesContent}>
//         {notes.map(note => (
//           <NoteCard key={note.id} note={note} onDelete={deleteNote} />
//         ))}
        
//         {notes.length === 0 && (
//           <View style={styles.emptyContainer}>
//             <Text style={styles.emptyText}>🌙 Заметок пока нет</Text>
//             <Text style={styles.emptySubtext}>Добавьте первую идею и она появится здесь!</Text>
//           </View>
//         )}
//       </ScrollView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: COLORS.background,
//     padding: 20,
//     paddingTop: 60,
//   },
//   header: {
//     marginBottom: 30,
//     alignItems: 'center',
//   },
//   title: {
//     fontSize: 32,
//     fontWeight: 'bold',
//     color: COLORS.primaryDark,
//     textAlign: 'center',
//     marginBottom: 8,
//     fontFamily: 'System',
//   },
//   subtitle: {
//     fontSize: 16,
//     color: COLORS.textSecondary,
//     textAlign: 'center',
//     fontFamily: 'System',
//   },
//   tabs: {
//     flexDirection: 'row',
//     marginBottom: 25,
//     backgroundColor: COLORS.surface,
//     borderRadius: 20,
//     overflow: 'hidden',
//     shadowColor: COLORS.primaryDark,
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.1,
//     shadowRadius: 8,
//     elevation: 3,
//   },
//   tab: {
//     flex: 1,
//     padding: 18,
//     alignItems: 'center',
//     backgroundColor: COLORS.surface,
//   },
//   activeTab: {
//     backgroundColor: COLORS.primary,
//   },
//   tabText: {
//     color: COLORS.textSecondary,
//     fontWeight: '600',
//     fontSize: 16,
//     fontFamily: 'System',
//   },
//   activeTabText: {
//     color: COLORS.surface,
//   },
//   inputContainer: {
//     marginBottom: 20,
//     position: 'relative',
//   },
//   textInput: {
//     backgroundColor: COLORS.surface,
//     padding: 20,
//     borderRadius: 20,
//     fontSize: 16,
//     minHeight: 140,
//     textAlignVertical: 'top',
//     borderWidth: 2,
//     borderColor: 'transparent',
//     color: COLORS.text,
//     fontFamily: 'System',
//     shadowColor: COLORS.primaryLight,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 6,
//     elevation: 2,
//   },
//   inputBorder: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     borderRadius: 20,
//     borderWidth: 2,
//     borderColor: COLORS.primaryLight,
//     opacity: 0.3,
//     pointerEvents: 'none',
//   },
//   submitButton: {
//     backgroundColor: COLORS.primary,
//     padding: 18,
//     borderRadius: 20,
//     alignItems: 'center',
//     marginBottom: 25,
//     shadowColor: COLORS.primaryDark,
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.3,
//     shadowRadius: 8,
//     elevation: 4,
//   },
//   submitButtonText: {
//     color: COLORS.surface,
//     fontWeight: '600',
//     fontSize: 18,
//     fontFamily: 'System',
//   },
//   filterContainer: {
//     marginBottom: 25,
//   },
//   filterTitle: {
//     fontSize: 18,
//     fontWeight: '600',
//     marginBottom: 12,
//     color: COLORS.primaryDark,
//     fontFamily: 'System',
//   },
//   tagsFilter: {
//     maxHeight: 45,
//   },
//   filterTag: {
//     paddingHorizontal: 18,
//     paddingVertical: 10,
//     backgroundColor: COLORS.surface,
//     borderRadius: 20,
//     marginRight: 10,
//     borderWidth: 2,
//     borderColor: COLORS.primaryLight,
//     shadowColor: COLORS.primaryLight,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 1,
//   },
//   activeFilterTag: {
//     backgroundColor: COLORS.primary,
//     borderColor: COLORS.primary,
//   },
//   filterTagText: {
//     color: COLORS.primary,
//     fontSize: 14,
//     fontWeight: '500',
//     fontFamily: 'System',
//   },
//   activeFilterTagText: {
//     color: COLORS.surface,
//     fontSize: 14,
//     fontWeight: '600',
//     fontFamily: 'System',
//   },
//   notesList: {
//     flex: 1,
//   },
//   notesContent: {
//     paddingBottom: 30,
//   },
//   emptyContainer: {
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 50,
//     backgroundColor: COLORS.surface,
//     borderRadius: 20,
//     marginTop: 20,
//     shadowColor: COLORS.primaryLight,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 6,
//     elevation: 2,
//   },
//   emptyText: {
//     fontSize: 20,
//     color: COLORS.primary,
//     marginBottom: 12,
//     fontWeight: '600',
//     fontFamily: 'System',
//   },
//   emptySubtext: {
//     fontSize: 16,
//     color: COLORS.textSecondary,
//     textAlign: 'center',
//     lineHeight: 22,
//     fontFamily: 'System',
//   },
// });


