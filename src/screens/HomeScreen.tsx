import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';

const HomeScreen: React.FC = () => {
  const { t } = useTranslation();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Navigation</Text>
        <View style={styles.labelRow}>
          <Text style={styles.label}>Home:</Text>
          <Text style={styles.value}>{t('nav.home', 'Home')}</Text>
        </View>
        <View style={styles.labelRow}>
          <Text style={styles.label}>Offers:</Text>
          <Text style={styles.value}>{t('nav.offers', 'Offers')}</Text>
        </View>
        <View style={styles.labelRow}>
          <Text style={styles.label}>Order:</Text>
          <Text style={styles.value}>{t('nav.order', 'Order')}</Text>
        </View>
        <View style={styles.labelRow}>
          <Text style={styles.label}>Find:</Text>
          <Text style={styles.value}>{t('nav.Find', 'Find')}</Text>
        </View>
        <View style={styles.labelRow}>
          <Text style={styles.label}>Account:</Text>
          <Text style={styles.value}>{t('nav.Account', 'Account')}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Order Screen</Text>
        <View style={styles.labelRow}>
          <Text style={styles.label}>Title:</Text>
          <Text style={styles.value}>{t('orderScreen.title', 'Order')}</Text>
        </View>
        <View style={styles.labelRow}>
          <Text style={styles.label}>Pickup Tab:</Text>
          <Text style={styles.value}>{t('orderScreen.tabs.pickup', 'Pickup')}</Text>
        </View>
        <View style={styles.labelRow}>
          <Text style={styles.label}>Delivery Tab:</Text>
          <Text style={styles.value}>{t('orderScreen.tabs.delivery', 'Delivery')}</Text>
        </View>
        <View style={styles.labelRow}>
          <Text style={styles.label}>Select Location:</Text>
          <Text style={styles.value}>{t('orderScreen.selectLocation', 'Select Location')}</Text>
        </View>
        <View style={styles.labelRow}>
          <Text style={styles.label}>Select Pickup Method:</Text>
          <Text style={styles.value}>{t('orderScreen.selectPickupMethod', 'Select Pickup Method')}</Text>
        </View>
        <View style={styles.labelRow}>
          <Text style={styles.label}>Pickup Button:</Text>
          <Text style={styles.value}>{t('orderScreen.pickupButton', 'Start pickup Order')}</Text>
        </View>
        <View style={styles.labelRow}>
          <Text style={styles.label}>Order Button:</Text>
          <Text style={styles.value}>{t('orderScreen.orderButton', 'Order Now')}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Location View Screen</Text>
        <View style={styles.labelRow}>
          <Text style={styles.label}>Title:</Text>
          <Text style={styles.value}>{t('locationViewScreen.title', 'Find Your Wendy\'s')}</Text>
        </View>
        <View style={styles.labelRow}>
          <Text style={styles.label}>Search Box:</Text>
          <Text style={styles.value}>{t('locationViewScreen.searchLocationBox', 'Search City, State or Zip')}</Text>
        </View>
        <View style={styles.labelRow}>
          <Text style={styles.label}>Nearby Tab:</Text>
          <Text style={styles.value}>{t('locationViewScreen.tabs.nearby', 'Nearby')}</Text>
        </View>
        <View style={styles.labelRow}>
          <Text style={styles.label}>Your Location Tab:</Text>
          <Text style={styles.value}>{t('locationViewScreen.tabs.yourLocation', 'Your Location')}</Text>
        </View>
        <View style={styles.labelRow}>
          <Text style={styles.label}>Nearby Empty State Title:</Text>
          <Text style={styles.value}>{t('locationViewScreen.nearbyEmptySaste.title', 'Uh-Oh!')}</Text>
        </View>
        <View style={styles.labelRow}>
          <Text style={styles.label}>Result Card Order Button:</Text>
          <Text style={styles.value}>{t('locationViewScreen.resutlCard.orderButton', 'Order Here')}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account Screen</Text>
        <View style={styles.labelRow}>
          <Text style={styles.label}>Title:</Text>
          <Text style={styles.value}>{t('locationViewScreen.accountScreen.title', 'Account')}</Text>
        </View>
        <View style={styles.labelRow}>
          <Text style={styles.label}>Mobile Pay:</Text>
          <Text style={styles.value}>{t('locationViewScreen.accountScreen.mobilePay', 'Mobile Pay')}</Text>
        </View>
        <View style={styles.labelRow}>
          <Text style={styles.label}>Favorites:</Text>
          <Text style={styles.value}>{t('locationViewScreen.accountScreen.favorites', 'Favorites')}</Text>
        </View>
        <View style={styles.labelRow}>
          <Text style={styles.label}>Notifications:</Text>
          <Text style={styles.value}>{t('locationViewScreen.accountScreen.notifications', 'Notifications')}</Text>
        </View>
        <View style={styles.labelRow}>
          <Text style={styles.label}>Settings:</Text>
          <Text style={styles.value}>{t('locationViewScreen.accountScreen.settings', 'Settings')}</Text>
        </View>
        <View style={styles.labelRow}>
          <Text style={styles.label}>Contact Us:</Text>
          <Text style={styles.value}>{t('locationViewScreen.accountScreen.contactUs', 'Contact Us')}</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  section: {
    backgroundColor: 'white',
    margin: 10,
    padding: 15,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
    borderBottomWidth: 2,
    borderBottomColor: '#007AFF',
    paddingBottom: 5,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  label: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
    flex: 1,
  },
  value: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
    flex: 1,
    textAlign: 'right',
  },
});

export default HomeScreen;
