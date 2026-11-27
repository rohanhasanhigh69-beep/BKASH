import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

export default function LoginScreen() {
  const [pin, setPin] = useState('');
  const router = useRouter();

  const handleLogin = () => {
    if (pin === '555555') {
      router.replace('/home');
    } else {
      Alert.alert('Error', 'Invalid PIN. Please use 555555');
      setPin('');
    }
  };

  const handlePinInput = (digit: string) => {
    if (pin.length < 6) {
      const newPin = pin + digit;
      setPin(newPin);
      if (newPin.length === 6) {
        setTimeout(() => {
          if (newPin === '555555') {
            router.replace('/home');
          } else {
            Alert.alert('Error', 'Invalid PIN. Please use 555555');
            setPin('');
          }
        }, 300);
      }
    }
  };

  const handleDelete = () => {
    setPin(pin.slice(0, -1));
  };

  return (
    <LinearGradient colors={['#E2136E', '#D91768']} style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <View style={styles.content}>
          {/* Logo */}
          <View style={styles.logoContainer}>
            <View style={styles.logoCircle}>
              <Text style={styles.logoText}>bKash</Text>
            </View>
          </View>

          {/* Account Info */}
          <View style={styles.accountInfo}>
            <Text style={styles.phoneNumber}>01722371906</Text>
            <Text style={styles.accountName}>Rohan</Text>
          </View>

          {/* PIN Input Display */}
          <View style={styles.pinDisplay}>
            <Text style={styles.pinLabel}>Enter your PIN</Text>
            <View style={styles.pinDots}>
              {[0, 1, 2, 3, 4, 5].map((index) => (
                <View
                  key={index}
                  style={[
                    styles.pinDot,
                    pin.length > index && styles.pinDotFilled,
                  ]}
                />
              ))}
            </View>
          </View>

          {/* Number Pad */}
          <View style={styles.numberPad}>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((number) => (
              <TouchableOpacity
                key={number}
                style={styles.numberButton}
                onPress={() => handlePinInput(number.toString())}
              >
                <Text style={styles.numberText}>{number}</Text>
              </TouchableOpacity>
            ))}
            <View style={styles.numberButton} />
            <TouchableOpacity
              style={styles.numberButton}
              onPress={() => handlePinInput('0')}
            >
              <Text style={styles.numberText}>0</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.numberButton}
              onPress={handleDelete}
            >
              <Text style={styles.deleteText}>⌫</Text>
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <TouchableOpacity style={styles.forgotPin}>
            <Text style={styles.forgotPinText}>Forgot PIN?</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingTop: 80,
    paddingHorizontal: 20,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  logoText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  accountInfo: {
    alignItems: 'center',
    marginBottom: 50,
  },
  phoneNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  accountName: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  pinDisplay: {
    alignItems: 'center',
    marginBottom: 50,
  },
  pinLabel: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 20,
  },
  pinDots: {
    flexDirection: 'row',
    gap: 15,
  },
  pinDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderWidth: 2,
    borderColor: '#fff',
  },
  pinDotFilled: {
    backgroundColor: '#fff',
  },
  numberPad: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    maxWidth: 300,
    alignSelf: 'center',
  },
  numberButton: {
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 8,
  },
  numberText: {
    fontSize: 32,
    color: '#fff',
    fontWeight: '300',
  },
  deleteText: {
    fontSize: 28,
    color: '#fff',
  },
  forgotPin: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
  },
  forgotPinText: {
    color: '#fff',
    fontSize: 16,
    textDecorationLine: 'underline',
  },
});
