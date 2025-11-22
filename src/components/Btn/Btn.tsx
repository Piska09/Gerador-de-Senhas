import React, {useState} from 'react';
import { Text, Pressable } from 'react-native';

import { CxInput } from '../CxInput/CxInput';
import { generatepass } from '../../services/passServices';

import * as Clipboard from 'expo-clipboard';
import { styles } from './BtnStyle';

export function Btn() {
  const [pass, setPass] = useState('')

  function handleGenerateBtn() {
    let token = generatepass()
    setPass(token)
  }

  function handlecleanBtn(){
    setPass('')
  }

  function handleCopy(){
    Clipboard.setStringAsync(pass);
  }

  return (
    <>
      <CxInput pass={pass}/>

        <Pressable onPress={handleGenerateBtn}
          style={styles.btn}>
          <Text>Gerar Senha 🔄</Text>
        </Pressable>

        <Pressable onPress={handlecleanBtn}
          style={styles.btn}>
          <Text>Limpar 🧹</Text>
        </Pressable>

        <Pressable onPress={handleCopy}
          style={styles.btn}>
          <Text>Copiar ✂️</Text>
        </Pressable>

    </>
  );
}