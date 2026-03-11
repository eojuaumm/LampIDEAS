import React, {useState} from 'react';
import { 
    View,
    Text,
    TextInput,
    Image,
    TouchableOpacity,
    Alert,
 } from 'react-native';
 import { styles } from './styles';
 import Logo from '../../assets/logolamp.png';
 import {MaterialIcons} from '@expo/vector-icons';
 import { useFonts } from 'expo-font';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fontsLoaded] = useFonts({
    'valentines': require('../../assets/fonts/valentines.otf'),
  });

  if (!fontsLoaded) {
    return null;
  }

  function getLogin() {
    try {
      if (!email || !password) {
        return Alert.alert('Atenção!', 'Preencha os campos vazios!');
      }
      Alert.alert('Logou!', 'Bem-vindo fera')
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.boxTop}>
        <Image 
           source={Logo}
           style={styles.logo}
           resizeMode='contain'
        />
        <Text 
           style={[styles.titulo,
           {fontFamily: 'valentines'}]}>
            LampIDEAS
           </Text>
      </View>
      <View style={styles.boxMid}>
        <Text style={styles.inputtext}>   ENDEREÇO de E-MAIL</Text>
        <View style={styles.boxinput}>
        <TextInput style={styles.input} value={email} onChangeText={setEmail}/>
        <MaterialIcons name="email" size={20} color="gray" />
        </View>
        <Text style={styles.inputtext}>   SENHA</Text>
        <View style={styles.boxinput}>
        <TextInput style={styles.input} value={password} onChangeText={setPassword}/>
        <MaterialIcons name="remove-red-eye" size={20} color="gray" />
        </View>
      </View>
      <View style={styles.boxBot}>
        <TouchableOpacity style={styles.button} onPress={getLogin}>
          <Text style={styles.buttontext}>ENTRAR</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}