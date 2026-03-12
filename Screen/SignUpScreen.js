import React, { useState, useContext } from 'react';
import { View, TextInput, Button, Text, StyleSheet, Alert } from 'react-native';
import { UsernameContext, TokenContext } from '../Context/Context';  // Importer les contextes
import { signUp } from '../api/sign';  // Importer la fonction signUp

export default function SignUpScreen({ navigation }) {
  //const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useContext(UsernameContext);  // Utilisation du contexte pour le nom d'utilisateur
  const [token, setToken] = useContext(TokenContext);  // Utilisation du contexte pour le jeton
  const [error, setError] = useState("");

  const handleSignUp = () => {

    /*if (!username || !password) {
      Alert.alert("Erreur", "Veuillez entrer un nom d'utilisateur et un mot de passe");
      return;
    }*/
    
    signUp(username, password)
      .then((token) => {
        setUsername(username);  
        setToken(token);  
        //Alert.alert("Inscription réussie", "Bienvenue !");
        navigation.navigate('Home');
      })
      .catch((error) => {
        console.log("Erreur lors de l'inscription:", error);  // Affiche l'erreur dans la console
        setError(error.message);
      });
};


  return (
    <View style={styles.container}>
      <Text style={styles.header}>S'inscrire</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Nom d'utilisateur"
        value={username}
        onChangeText={setUsername}
      />
      
      <TextInput
        style={styles.input}
        placeholder="Mot de passe"
        secureTextEntry={true}
        value={password}
        onChangeText={setPassword}
      />
      {error !== "" && (
        <Text style={styles.err}>{error}</Text>
      )}
      <Button title="S'inscrire" onPress={handleSignUp} color="green" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 20,
    paddingLeft: 8,
    borderRadius: 5,
  },
  err: {
    color: 'red',
    backgroundColor: 'Black',
  },
});
