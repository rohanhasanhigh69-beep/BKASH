import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

// Transaction data
const transactions = [
  {
    id: '1',
    type: 'Send Money',
    recipient: '01812345678',
    amount: -1500,
    date: '2024-11-27',
    time: '10:30 AM',
    trxId: 'BMA3K4L5M6N7',
  },
  {
    id: '2',
    type: 'Mobile Recharge',
    recipient: '01722371906',
    amount: -299,
    date: '2024-11-26',
    time: '03:15 PM',
    trxId: 'BMA3K4L5M6N8',
  },
  {
    id: '3',
    type: 'Cash In',
    recipient: 'Agent: 01998765432',
    amount: 10000,
    date: '2024-11-25',
    time: '11:00 AM',
    trxId: 'BMA3K4L5M6N9',
  },
  {
    id: '4',
    type: 'Payment',
    recipient: 'Daraz Online',
    amount: -2450,
    date: '2024-11-24',
    time: '08:45 PM',
    trxId: 'BMA3K4L5M6P0',
  },
  {
    id: '5',
    type: 'Send Money',
    recipient: '01676543210',
    amount: -3000,
    date: '2024-11-23',
    time: '02:20 PM',
    trxId: 'BMA3K4L5M6P1',
  },
  {
    id: '6',
    type: 'Cash Out',
    recipient: 'Agent: 01845678901',
    amount: -5000,
    date: '2024-11-22',
    time: '05:30 PM',
    trxId: 'BMA3K4L5M6P2',
  },
  {
    id: '7',
    type: 'Add Money',
    recipient: 'From Bank Account',
    amount: 15000,
    date: '2024-11-21',
    time: '09:00 AM',
    trxId: 'BMA3K4L5M6P3',
  },
  {
    id: '8',
    type: 'Payment',
    recipient: 'WASA Bill',
    amount: -845,
    date: '2024-11-20',
    time: '01:15 PM',
    trxId: 'BMA3K4L5M6P4',
  },
];

export default function HomeScreen() {
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [fadeAnim] = useState(new Animated.Value(1));

  const toggleBalance = () => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();

    setTimeout(() => {
      setBalanceVisible(!balanceVisible);
    }, 150);
  };

  const formatBalance = (amount: number) => {
    return amount.toLocaleString('en-BD');
  };

  const ServiceButton = ({
    icon,
    title,
    color,
  }: {
    icon: any;
    title: string;
    color: string;
  }) => (
    <TouchableOpacity
      style={styles.serviceButton}
      onPress={() => Alert.alert(title, 'Feature coming soon!')}
    >
      <LinearGradient
        colors={[color, color + 'DD']}
        style={styles.serviceIconContainer}
      >
        <Ionicons name={icon} size={28} color="#fff" />
      </LinearGradient>
      <Text style={styles.serviceTitle}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient colors={['#E2136E', '#D91768']} style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity>
            <Ionicons name="menu" size={28} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>bKash</Text>
          <TouchableOpacity>
            <Ionicons name="notifications-outline" size={28} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Balance Card */}
        <View style={styles.balanceCard}>
          <View style={styles.balanceHeader}>
            <View>
              <Text style={styles.balanceLabel}>Balance</Text>
              <Animated.View style={{ opacity: fadeAnim }}>
                <Text style={styles.balanceAmount}>
                  {balanceVisible ? `৳ ${formatBalance(56000)}` : '৳ ••••••'}
                </Text>
              </Animated.View>
            </View>
            <TouchableOpacity
              onPress={toggleBalance}
              style={styles.eyeButton}
            >
              <Ionicons
                name={balanceVisible ? 'eye-outline' : 'eye-off-outline'}
                size={24}
                color="#E2136E"
              />
            </TouchableOpacity>
          </View>
          <View style={styles.accountInfo}>
            <Text style={styles.accountNumber}>01722371906</Text>
            <Text style={styles.accountName}>Rohan</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Quick Services */}
        <View style={styles.servicesContainer}>
          <View style={styles.servicesRow}>
            <ServiceButton icon="send" title="Send Money" color="#9C27B0" />
            <ServiceButton icon="download" title="Cash Out" color="#F44336" />
            <ServiceButton
              icon="phone-portrait"
              title="Mobile Recharge"
              color="#FF9800"
            />
            <ServiceButton icon="card" title="Payment" color="#4CAF50" />
          </View>
          <View style={styles.servicesRow}>
            <ServiceButton icon="add-circle" title="Add Money" color="#2196F3" />
            <ServiceButton icon="qr-code" title="Scan QR" color="#00BCD4" />
            <ServiceButton
              icon="document-text"
              title="Pay Bill"
              color="#795548"
            />
            <ServiceButton icon="ellipsis-horizontal" title="More" color="#607D8B" />
          </View>
        </View>

        {/* Transactions */}
        <View style={styles.transactionsContainer}>
          <View style={styles.transactionsHeader}>
            <Text style={styles.transactionsTitle}>Recent Transactions</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          {transactions.map((transaction) => (
            <TouchableOpacity
              key={transaction.id}
              style={styles.transactionItem}
              onPress={() =>
                Alert.alert(
                  'Transaction Details',
                  `Type: ${transaction.type}\nTo: ${transaction.recipient}\nAmount: ৳${Math.abs(transaction.amount)}\nTrxID: ${transaction.trxId}\nDate: ${transaction.date} ${transaction.time}`
                )
              }
            >
              <View style={styles.transactionLeft}>
                <View
                  style={[
                    styles.transactionIcon,
                    {
                      backgroundColor:
                        transaction.amount > 0 ? '#E8F5E9' : '#FFEBEE',
                    },
                  ]}
                >
                  <Ionicons
                    name={
                      transaction.amount > 0
                        ? 'arrow-down'
                        : 'arrow-up'
                    }
                    size={20}
                    color={transaction.amount > 0 ? '#4CAF50' : '#F44336'}
                  />
                </View>
                <View style={styles.transactionInfo}>
                  <Text style={styles.transactionType}>
                    {transaction.type}
                  </Text>
                  <Text style={styles.transactionRecipient}>
                    {transaction.recipient}
                  </Text>
                  <Text style={styles.transactionDate}>
                    {transaction.date} • {transaction.time}
                  </Text>
                </View>
              </View>
              <View style={styles.transactionRight}>
                <Text
                  style={[
                    styles.transactionAmount,
                    {
                      color: transaction.amount > 0 ? '#4CAF50' : '#F44336',
                    },
                  ]}
                >
                  {transaction.amount > 0 ? '+' : ''}৳
                  {formatBalance(Math.abs(transaction.amount))}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 100,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  balanceCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  balanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  balanceLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  balanceAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#E2136E',
  },
  eyeButton: {
    padding: 5,
  },
  accountInfo: {
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingTop: 15,
  },
  accountNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 3,
  },
  accountName: {
    fontSize: 14,
    color: '#666',
  },
  content: {
    flex: 1,
    marginTop: -50,
  },
  servicesContainer: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    borderRadius: 16,
    padding: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    marginBottom: 20,
  },
  servicesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  serviceButton: {
    alignItems: 'center',
    width: '23%',
  },
  serviceIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  serviceTitle: {
    fontSize: 11,
    color: '#333',
    textAlign: 'center',
    fontWeight: '500',
  },
  transactionsContainer: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    borderRadius: 16,
    padding: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  transactionsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  transactionsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  seeAllText: {
    fontSize: 14,
    color: '#E2136E',
    fontWeight: '600',
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionType: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 3,
  },
  transactionRecipient: {
    fontSize: 13,
    color: '#666',
    marginBottom: 2,
  },
  transactionDate: {
    fontSize: 12,
    color: '#999',
  },
  transactionRight: {
    alignItems: 'flex-end',
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  bottomPadding: {
    height: 30,
  },
});
