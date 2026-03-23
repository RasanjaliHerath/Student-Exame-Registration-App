import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ScrollView,
  Alert,
  SafeAreaView,
} from 'react-native';

export default function RecordScreen({ route, navigation }) {
  const { subjects = [] } = route.params || {};

  const [fullName, setFullName] = useState('');
  const [registrationNumber] = useState('2019ICT01'); 
  const [contactNumber, setContactNumber] = useState('');
  const [examType, setExamType] = useState('');

  // You can keep these or make dynamic based on examType
  const paymentData = [
    { id: '1', type: 'Medical', amount: 'Rs. 1,000.00', desc: 'Medical Certificate Entry' },
    { id: '2', type: 'Resit', amount: 'Rs. 1,500.00', desc: 'Repeat / Resit Examination' },
    { id: '3', type: 'Update', amount: 'Rs. 500.00', desc: 'Record / Grade Update' },
  ];

  const handleConfirm = () => {
    if (!fullName.trim() || !contactNumber.trim() || !examType.trim()) {
      Alert.alert('Required', 'Please fill all fields.');
      return;
    }

    const normalized = examType.toLowerCase().trim();
    if (!['medical', 'resit', 'update'].includes(normalized)) {
      Alert.alert('Invalid', 'Exam type must be: Medical, Resit or Update');
      return;
    }

    if (subjects.length === 0) {
      Alert.alert('No Subjects', 'Please go back and select at least one subject.');
      return;
    }

    const selectedFee = paymentData.find(p => p.type.toLowerCase() === normalized);

    Alert.alert(
      'Confirm Registration?',
      `Student: ${fullName.trim()}\nReg. No: ${registrationNumber}\nContact: ${contactNumber}\nExam Type: ${examType}\nSubjects: ${subjects.join(', ')}\n\nApplicable Fee: ${selectedFee ? selectedFee.amount : '—'}\n\nProceed with submission?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Confirm',
          onPress: () => {
            Alert.alert('Success', 'Your exam registration has been submitted!', [
              { text: 'OK', onPress: () => navigation.navigate('Home') },
            ]);
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator
      >
        <Text style={styles.title}>Exam Registration Details</Text>

        {/* Summary of selected subjects */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Selected Subjects</Text>
          {subjects.length > 0 ? (
            subjects.map((sub, i) => (
              <Text key={i} style={styles.summaryItem}>• {sub}</Text>
            ))
          ) : (
            <Text style={styles.noSubjects}>No subjects selected</Text>
          )}
        </View>

        <Text style={styles.sectionTitle}>Personal Information</Text>

        <Text style={styles.label}>Registration Number</Text>
        <Text style={styles.readOnlyInput}>{registrationNumber}</Text>

        <Text style={styles.label}>Full Name *</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your full name"
          value={fullName}
          onChangeText={setFullName}
        />

        <Text style={styles.label}>Contact Number *</Text>
        <TextInput
          style={styles.input}
          placeholder="077xxxxxxx or 011xxxxxxx"
          value={contactNumber}
          onChangeText={setContactNumber}
          keyboardType="phone-pad"
        />

        <Text style={styles.sectionTitle}>Exam Entry Type *</Text>
        <TextInput
          style={styles.input}
          placeholder="Type exactly: Medical / Resit / Update"
          value={examType}
          onChangeText={setExamType}
        />
        <Text style={styles.helperText}>Example: Resit</Text>

        <Text style={styles.sectionTitle}>Applicable Fees</Text>
        <FlatList
          data={paymentData}
          scrollEnabled={false}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.feeItem}>
              <View>
                <Text style={styles.feeType}>{item.type}</Text>
                <Text style={styles.feeDesc}>{item.desc}</Text>
              </View>
              <Text style={styles.feeAmount}>{item.amount}</Text>
            </View>
          )}
        />

        <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
          <Text style={styles.confirmText}>Confirm & Submit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>Back to Subject Selection</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fffaf2' }, // light cream
  scroll: { flex: 1 },
  container: { padding: 24, paddingBottom: 60, flexGrow: 1 },

  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#7b1113', // maroon heading
    marginBottom: 24,
  },

  summaryCard: {
    backgroundColor: '#fffaf2',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#e5d5b5', // soft beige border
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#7b1113',
    marginBottom: 8,
  },
  summaryItem: {
    fontSize: 15,
    color: '#2b2b2b',
    marginVertical: 2,
  },
  noSubjects: {
    color: '#b91c1c',
    fontStyle: 'italic',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#7b1113',
    marginTop: 20,
    marginBottom: 12,
  },

  label: {
    fontSize: 15,
    fontWeight: '500',
    color: '#4b5563',
    marginBottom: 6,
  },

  readOnlyInput: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    color: '#2b2b2b',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e5d5b5',
  },

  input: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 16,
    fontSize: 16,
    borderWidth: 1.5,
    borderColor: '#e5d5b5',
  },

  helperText: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: -8,
    marginBottom: 20,
  },

  feeItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e5d5b5',
  },
  feeType: {
    fontSize: 15,
    fontWeight: '600',
    color: '#7b1113',
  },
  feeDesc: {
    fontSize: 13,
    color: '#6b7280',
  },
  feeAmount: {
    fontSize: 16,
    fontWeight: '700',
    color: '#d4af37', // gold fee
  },

  confirmButton: {
    backgroundColor: '#d4af37', // gold button
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 32,
    shadowColor: '#d4af37',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  confirmText: {
    color: '#ffffff', // white text on gold
    fontSize: 17,
    fontWeight: '600',
  },

  backButton: {
    marginTop: 20,
    padding: 12,
    alignItems: 'center',
  },
  backText: {
    color: '#7b1113',
    fontSize: 15,
    fontWeight: '500',
  },
});