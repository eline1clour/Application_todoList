import React, { useContext } from 'react';
import { View, Button, Text, StyleSheet } from 'react-native';
import { TokenContext, UsernameContext } from '../Context/Context'; // Assurez-vous que ces contextes existent

export default function SignOutScreen({ navigation }) {
  const [token, setToken] = useContext(TokenContext); // Accéder au jeton d'authentification
  const [username, setUsername] = useContext(UsernameContext); // Accéder au nom d'utilisateur

  // Fonction pour déconnecter l'utilisateur
  const handleSignOut = () => {
    setToken(null); // Réinitialiser le jeton
    setUsername(null); // Réinitialiser le nom d'utilisateur

    // React mettra automatiquement à jour l'application et redirigera vers SignIn
    navigation.navigate('SignIn'); // Naviguer vers l'écran de connexion (facultatif si tu utilises la navigation conditionnelle)
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Voulez-vous vous déconnecter ?</Text>
      <Button style={styles.button} title="Se déconnecter" onPress={handleSignOut} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 20,
  },
  text: {
    fontSize: 18,
    marginBottom: 20,
  },
  button: { 
    color: "green",
  }
  });
