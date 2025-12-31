import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../colors/colors';

const CryptoRow = ({ item }) => {
  const priceColor = item.isUp ? colors.green : colors.red;

  return (
    <View style={styles.row}>
      <View>
        <Text style={styles.pair}>{item.pair}</Text>
      </View>

      <Text style={[styles.price, { color: priceColor }]}>{item.price}</Text>

      <Text style={[styles.change, { color: priceColor }]}>{item.change}%</Text>
    </View>
  );
};

export default memo(CryptoRow);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  pair: {
    fontWeight: '600',
    color: colors.text,
  },
  ltpLabel: {
    fontSize: 12,
    color: '#6b7280',
  },
  price: {
    fontWeight: '700',
    minWidth: 90,
    textAlign: 'right',
  },
  change: {
    minWidth: 70,
    textAlign: 'right',
  },
});
