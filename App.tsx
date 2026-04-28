import React, { useState, useEffect } from 'react';
import { View, StyleSheet, SafeAreaView, Text, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import LanguageSelector from './src/components/LanguageSelector';
import LoadingIndicator from './src/components/LoadingIndicator';
import HomeScreen from './src/screens/HomeScreen';
import { initializeI18n, loadLanguage } from './src/i18n';
import i18n from './src/i18n';
import { LanguageCode } from './src/types';

export default function App(): JSX.Element {
  const [currentLanguage, setCurrentLanguage] = useState<LanguageCode | string>('en');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isChangingLanguage, setIsChangingLanguage] = useState<boolean>(false);

  useEffect(() => {
    // Initialize i18n on app start
    const init = async (): Promise<void> => {
      try {
        setIsLoading(true);
        await initializeI18n();
        const currentLang = i18n.language || 'en';
        setCurrentLanguage(currentLang);
      } catch (error) {
        console.error('Failed to initialize i18n:', error);
        Alert.alert('Error', 'Failed to load translations. Please check your connection.');
      } finally {
        setIsLoading(false);
      }
    };

    init();
  }, []);

  const handleLanguageChange = async (languageCode: string): Promise<void> => {
    try {
      setIsChangingLanguage(true);
      await loadLanguage(languageCode);
      setCurrentLanguage(languageCode);
    } catch (error) {
      console.error('Failed to change language:', error);
      Alert.alert(
        'Error',
        `Failed to load translations for ${languageCode}. Please try again.`
      );
    } finally {
      setIsChangingLanguage(false);
    }
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar style="auto" />
        <View style={styles.loadingContainer}>
          <LoadingIndicator visible={true} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Translation Demo</Text>
        <LanguageSelector
          selectedLanguage={currentLanguage}
          onLanguageChange={handleLanguageChange}
          isLoading={isChangingLanguage}
        />
      </View>
      <HomeScreen />
      <LoadingIndicator visible={isChangingLanguage} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: 'white',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
    color: '#333',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
