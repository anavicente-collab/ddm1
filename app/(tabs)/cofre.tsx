import React, { useState } from 'react';
import { Alert, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function App() {
  const [senhaInput, setSenhaInput] = useState('');
  const [invadido, setInvadido] = useState(false);

  const SENHA_SECRETA = '3031';

  function tentarAbrir() {
    if (senhaInput === SENHA_SECRETA) {
      setInvadido(true);
    } else {
      Alert.alert('Senha incorreta!', 'Tente adivinhar de novo.');
      setSenhaInput('');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Cofre da Barbie 💖</Text>

      <Image 
        source={require('@/assets/images/cofre.png')} 
        style={styles.imagemCofre} 
        resizeMode="contain"
      />

      {!invadido ? (
        <View style={styles.form}>
          <TextInput
            style={styles.input}
            placeholder="Digite a senha..."
            placeholderTextColor="#888"
            secureTextEntry
            keyboardType="numeric"
            value={senhaInput}
            onChangeText={setSenhaInput}
          />

          <TouchableOpacity style={styles.botao} onPress={tentarAbrir}>
            <Text style={styles.textoBotao}>Abrir Cofre</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.mensagemSucesso}>
          <Text style={styles.textoSucesso}> Você invadiu o cofre da Barbie!🦹🏼</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffc0cb', // Rosa Barbie
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#d11162',
    marginBottom: 20,
  },
  imagemCofre: {
    width: 300,
    height: 300,
    marginBottom: 30,
  },
  form: {
    width: '100%',
    alignItems: 'center',
  },
  input: {
    width: '80%',
    backgroundColor: '#FFF',
    color: '#000',
    padding: 14,
    borderRadius: 8,
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#d11162',
  },
  botao: {
    width: '80%',
    backgroundColor: '#d11162',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoBotao: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  mensagemSucesso: {
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#d11162',
    alignItems: 'center',
  },
  textoSucesso: {
    color: '#d11162',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});