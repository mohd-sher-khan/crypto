import React from 'react';
import { View, Button, Text } from 'react-native';

const SortHeader = ({ onSort }) => {
  return (
    <View>
      <View style={{ marginTop: 10 }}>
        <Text>Sort By</Text>
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Button title="Price" onPress={() => onSort('price')} />
        <Button title="24h %  Change" onPress={() => onSort('change')} />
      </View>
    </View>
  );
};

export default SortHeader;
