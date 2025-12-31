import React from 'react';
import { FlatList } from 'react-native';
import CryptoRow from './CryptoRow';

const CryptoList = ({ data }) => {
  return (
    <FlatList
      data={data}
      keyExtractor={item => item.pair}
      renderItem={({ item }) => <CryptoRow item={item} />}
    />
  );
};

export default CryptoList;
