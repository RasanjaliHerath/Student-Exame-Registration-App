import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from 'react-native';

export default function HomeScreen({ navigation }) {
  const subjects = [
   
    'TICT4242(T) –Mobile Application Development ',
    'TICT4242(P) –Mobile Application Development ',
    'TICT4262(T)-Cloud Application Development',
    'TICT4262(P)-Cloud Application Development',
    'TICT4223(T)-Digital Image Processing',
    'TICT4223(P)-Digital Image Processing',
    'TICT4233(T)- e-Commerce',
    'TICT4233(P)- e-Commerce',
    'TICT4213(P)-Data Mining & Data Warehousing',
    'TICT4213(T)-Data Mining & Data Warehousing',
  ];

  const [selectedSubjects, setSelectedSubjects] = useState([]);

  const toggleSubject = (subject) => {
    setSelectedSubjects((prev) =>
      prev.includes(subject)
        ? prev.filter((s) => s !== subject)
        : [...prev, subject]
    );
  };

  const isProceedDisabled = selectedSubjects.length === 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Choose Your Subjects</Text>
        <Text style={styles.subtitle}>Select all that apply</Text>

        {subjects.map((subject) => (
          <TouchableOpacity
            key={subject}
            style={[
              styles.subjectCard,
              selectedSubjects.includes(subject) && styles.selectedCard,
            ]}
            onPress={() => toggleSubject(subject)}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.subjectText,
                selectedSubjects.includes(subject) && styles.selectedText,
              ]}
            >
              {subject}
            </Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={[
            styles.proceedButton,
            isProceedDisabled && styles.proceedDisabled,
          ]}
          onPress={() =>
            navigation.navigate('Record', { subjects: selectedSubjects })
          }
          disabled={isProceedDisabled}
        >
          <Text style={styles.proceedText}>
            Proceed {selectedSubjects.length > 0 ? `(${selectedSubjects.length})` : ''}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fffaf2', // light cream background
  },
  container: {
    padding: 24,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#7b1113', // maroon heading
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#6b7280',
    marginBottom: 32,
  },
  subjectCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,
    borderWidth: 1.5,
    borderColor: '#e5d5b5', // soft beige border
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  selectedCard: {
    borderColor: '#7b1113', // maroon highlight
    backgroundColor: '#fff4cc', // very light gold tint
    borderWidth: 2,
  },
  subjectText: {
    fontSize: 16,
    color: '#2b2b2b',
    fontWeight: '500',
  },
  selectedText: {
    color: '#7b1113',
    fontWeight: '600',
  },
  proceedButton: {
    backgroundColor: '#d4af37', // gold button
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 28,
    shadowColor: '#d4af37',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  proceedDisabled: {
    backgroundColor: '#e5d5b5',
    shadowColor: '#000',
    shadowOpacity: 0.1,
  },
  proceedText: {
    color: '#ffffff', // white text on gold
    fontSize: 17,
    fontWeight: '600',
  },
});