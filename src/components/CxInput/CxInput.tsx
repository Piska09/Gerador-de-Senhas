import React from 'react';
import { TextInput } from 'react-native';

import {styles} from './CxInputStyle';

interface CxInputProps {
  pass: string;
}

export function CxInput(props: CxInputProps) {
  return (
    <TextInput style={styles.input} placeholder='Password'
    value={props.pass}
    textAlign='center'
    editable={false}
    />
  );
}