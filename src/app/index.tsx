import axios from 'axios';
import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';


export default function App() {
  const [cep, setCep] = useState('');
  const [number, onChangeNumber] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

const buscarCep = async () => {
  try {
    const response = await axios.get(`https://viacep.com.br/ws/${number}/json/`);
    setCep(response.data);
  } catch (error) {
      console.log(error);
  } finally {
    setLoading(false);
  }
};

console.log("cep:", cep)



  return (
    <View style={styles.container}>
      <TextInput
          style={styles.input}
          onChangeText={onChangeNumber}
          value={number}
          placeholder="Digite seu CEP:"
          keyboardType="numeric"
        />


      <Button
        title="Buscar CEP"
        onPress={buscarCep}
      />

      <Text>{cep?.bairro}</Text>
      <Text>{cep?.estado}</Text>
      <Text>{cep?.localidade}</Text>
      <Text>{cep?.logradouro}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 30,
  },

  cep: {
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 30,
  },
  input:{
    height: 52,
    borderWidth: 1,
    borderRadius: 8,
    width: '80%'
  }
});
