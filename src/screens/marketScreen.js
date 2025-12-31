import React, { useEffect, useState, useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import { initialCoins } from '../data/mockData';
import { simulatePrice } from '../utils/priceStimulates';
import CryptoList from '../components/CryptoList';
import SortHeader from '../components/SortHeader';

const MarketScreen = () => {
  const [coins, setCoins] = useState(initialCoins);
  const [sortBy, setSortBy] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCoins(prev =>
        prev.map(coin => {
          const newPrice = simulatePrice(coin.price);
          const diff = newPrice - coin.price;
          const percent = ((diff / coin.price) * 100).toFixed(2);

          return {
            ...coin,
            price: newPrice,
            change: percent,
            isUp: diff >= 0,
          };
        }),
      );
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  const sortedCoins = useMemo(() => {
    if (!sortBy) return coins;
    console.log(coins);

    return [...coins].sort((a, b) =>
      sortBy === 'price' ? b.price - a.price : b.change - a.change,
    );
  }, [coins, sortBy]);

  return (
    <View style={styles.container}>
      <SortHeader onSort={setSortBy} />
      <CryptoList data={sortedCoins} />
    </View>
  );
};

export default MarketScreen;

const styles = StyleSheet.create({
  container: { padding: 16 },
});
