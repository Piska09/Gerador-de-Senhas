import React from 'react';
import { View, Text, Image } from 'react-native';

import { styles } from './LogoStyle';

export function Logo() {
  return (
    <View>
      <Text style={styles.title}>Gerador de senhas</Text>
      <Image 
        source={require('../../../assets/clogo.png')}
        style={{resizeMode: 'contain',
          height: 150,
          alignSelf: 'center'}}
        />
    </View>
  );
}