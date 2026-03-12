import React, { useState, useContext } from 'react';
import { View, TextInput, Button, Text, StyleSheet, Alert ,ActivityIndicator} from 'react-native';
import { signIn } from '../api/sign';  // Assurez-vous que ce chemin est correct
import { TokenContext, UsernameContext } from '../Context/Context';  // Importer les contextes pour le token et le nom d'utilisateur

export default function SignInScreen({ navigation }) {
  //const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useContext(TokenContext);  // Utilisation du contexte pour gérer le jeton
  const [username, setUsername] = useContext(UsernameContext);  // Utilisation du contexte pour gérer le nom d'utilisateur
  const [error, setError] = useState("");

  const handleSignIn = () => {
    //console.log("Connexion déclenchée :", username, password);
    setError("")
    signIn(username, password)
      .then(token => {
        setToken(token)
        setUsername(username)
        navigation.navigate('Home')
      })
      .catch(err => setError(err.message))
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Se connecter</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Nom d'utilisateur"
        value={username}
        onChangeText={setUsername}
      />
      
      <TextInput
        style={styles.input}
        placeholder="Mot de passe"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={true}
      />
      {error !== "" && (
        <Text style={styles.err}>{error}</Text>
      )}
      <Button
        //title={loading ? "Connexion..." : "Se connecter"}
        title='Se connecter'
        onPress={handleSignIn}
        //disabled={loading}
        color="green"
      />
      
      <Text style={styles.footerText}>
        Pas de compte ? <Text style={styles.link} onPress={() => navigation.navigate('SignUp')}>Créer un compte</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 12,
    paddingHorizontal: 10,
  },
  footerText: {
    textAlign: 'center',
    marginTop: 20,
  },
  link: {
    color: '#0b5a0fff',
    fontWeight: 'bold',
  },
  err: {
    color: 'red',
    backgroundColor: 'Black',
  },
});
