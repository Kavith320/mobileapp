import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Switch, SafeAreaView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { database } from '../firebase';
import { ref, onValue, set } from 'firebase/database';

export default function DeviceControlScreen({ navigation }) {
  const [isDeviceOn, setIsDeviceOn] = useState(false);
  const [temperature, setTemperature] = useState(28);
  const [humidity, setHumidity] = useState(60);

  useEffect(() => {
    // Listen for switch state from Firebase
    const switchRef = ref(database, 'switch/key1');
    const unsubscribeSwitch = onValue(switchRef, (snapshot) => {
      const data = snapshot.val();
      if (data !== null) {
        setIsDeviceOn(data === 1);
      }
    });

    // Listen for temperature
    const tempRef = ref(database, 'sensor/temperature');
    const unsubscribeTemp = onValue(tempRef, (snapshot) => {
      const data = snapshot.val();
      if (data !== null) setTemperature(data);
    });

    // Listen for humidity
    const humRef = ref(database, 'sensor/humidity');
    const unsubscribeHum = onValue(humRef, (snapshot) => {
      const data = snapshot.val();
      if (data !== null) setHumidity(data);
    });

    return () => {
      unsubscribeSwitch();
      unsubscribeTemp();
      unsubscribeHum();
    };
  }, []);

  const toggleSwitch = (value) => {
    // Optimistically update UI
    setIsDeviceOn(value);
    // Update Firebase
    set(ref(database, 'switch/key1'), value ? 1 : 0);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#4e8dff" />
          <Text style={styles.backText}>Settings</Text>
        </TouchableOpacity>
        <Ionicons name="settings-outline" size={24} color="#aaa" />
      </View>

      <View style={styles.container}>
        <Text style={styles.mainTitle}>Device Control</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>ESP32 Device Control</Text>

          <View style={styles.sensorContainer}>
            <View style={styles.sensorBox}>
              <View style={[styles.iconWrapper, { backgroundColor: '#fff0f0' }]}>
                <Ionicons name="thermometer-outline" size={24} color="#ff6b6b" />
              </View>
              <Text style={styles.sensorLabel}>Temperature</Text>
              <Text style={styles.sensorValue}>{temperature}°C</Text>
            </View>

            <View style={styles.sensorBox}>
              <View style={[styles.iconWrapper, { backgroundColor: '#f0f8ff' }]}>
                <Ionicons name="water-outline" size={24} color="#4e8dff" />
              </View>
              <Text style={styles.sensorLabel}>Humidity</Text>
              <Text style={styles.sensorValue}>{humidity}%</Text>
            </View>
          </View>

          <View style={styles.indicatorContainer}>
            <View style={styles.indicatorLeft}>
              <Ionicons 
                name="power" 
                size={30} 
                color={isDeviceOn ? "#4caf50" : "#ccc"} 
              />
              <View style={styles.indicatorTextContainer}>
                <Text style={styles.indicatorLabel}>Device Indicator</Text>
                <Text style={[styles.indicatorState, { color: isDeviceOn ? "#4caf50" : "#ff4747" }]}>
                  {isDeviceOn ? 'ON' : 'OFF'}
                </Text>
              </View>
            </View>
            <Switch
              trackColor={{ false: "#f4f3f4", true: "#81c784" }}
              thumbColor={isDeviceOn ? "#4caf50" : "#f4f3f4"}
              onValueChange={toggleSwitch}
              value={isDeviceOn}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f5f6fa',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    paddingTop: 10,
    paddingBottom: 15,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backText: {
    fontSize: 16,
    color: '#4e8dff',
    marginLeft: 5,
    fontWeight: '500',
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  sensorContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  sensorBox: {
    width: '47%',
    backgroundColor: '#fafafa',
    borderRadius: 15,
    padding: 15,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  sensorLabel: {
    fontSize: 12,
    color: '#888',
    marginBottom: 5,
  },
  sensorValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
  },
  indicatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  indicatorLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  indicatorTextContainer: {
    marginLeft: 15,
  },
  indicatorLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  indicatorState: {
    fontSize: 12,
    fontWeight: 'bold',
  },
});
