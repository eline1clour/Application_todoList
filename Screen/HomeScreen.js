import { useContext } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { UsernameContext } from '../Context/Context';  // Assure-toi que le contexte est bien importé

export default function HomeScreen() {
    const [username] = useContext(UsernameContext); // Utiliser le contexte pour récupérer le nom d'utilisateur

    return (
        <View style={styles.container}>
        <Text style={styles.welcomeText}>Bienvenue!</Text>
        <Text style={styles.usernameText}>Vous êtes connecté en tant que <Text style={styles.usernameBold}>{username}</Text></Text>
        
        {/*<Button title="Log Out" onPress={() => alert('Logging out')} color="green"/> un bouton pour déconnecter l'utilisateur */}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',  // Fond gris clair pour l'écran d'accueil
        padding: 20,
    },
    welcomeText: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,  // Espacement entre le texte et le suivant
        color: '#333',  // Texte foncé
    },
    usernameText: {
        fontSize: 18,
        color: '#555',  // Texte légèrement plus clair
        marginBottom: 20,  // Ajouter de l'espace avant le bouton
    },
    usernameBold: {
        fontWeight: 'bold',
        color: '#007BFF', 
    },
});
