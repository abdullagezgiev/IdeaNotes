import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { TagInput } from './TagInput';

const COLORS = {
  primary: '#8A4FFF',
  primaryLight: '#B18AFF',
  primaryDark: '#6B2FCC',
  surface: '#FFFFFF',
  text: '#2D2B35',
  textSecondary: '#6D6B75',
};

interface TextNoteInputProps {
  onSubmit: (content: string) => void;
  currentTags: string[];
  onTagsChange: (tags: string[]) => void;
  tagSuggestions: string[];
}

export const TextNoteInput: React.FC<TextNoteInputProps> = ({
  onSubmit,
  currentTags,
  onTagsChange,
  tagSuggestions,
}) => {
  const [text, setText] = useState('');

  const handleSubmit = () => {
    if (text.trim()) {
      onSubmit(text);
      setText('');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Введите вашу идею..."
          placeholderTextColor={COLORS.textSecondary}
          multiline
          style={styles.textInput}
          onSubmitEditing={handleSubmit}
          returnKeyType="done"
        />
        <View style={styles.inputBorder} />
      </View>

      <TagInput
        selectedTags={currentTags}
        onTagsChange={onTagsChange}
        suggestions={tagSuggestions}
      />

      {text.trim() && (
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>💾 Сохранить заметку</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 25,
  },
  inputContainer: {
    marginBottom: 20,
    position: 'relative',
  },
  textInput: {
    backgroundColor: COLORS.surface,
    padding: 20,
    borderRadius: 20,
    fontSize: 16,
    minHeight: 140,
    textAlignVertical: 'top',
    borderWidth: 2,
    borderColor: 'transparent',
    color: COLORS.text,
    fontFamily: 'System',
    shadowColor: COLORS.primaryLight,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
  },
  inputBorder: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: COLORS.primaryLight,
    opacity: 0.3,
    pointerEvents: 'none',
  },
  submitButton: {
    backgroundColor: COLORS.primary,
    padding: 18,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: COLORS.primaryDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  submitButtonText: {
    color: COLORS.surface,
    fontWeight: '600',
    fontSize: 16,
    fontFamily: 'System',
  },
});