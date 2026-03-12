import { useState } from 'react';
import { TextInput, Button, View, StyleSheet } from 'react-native';


export default function Input({ onSubmit }) {
    const [title, setTitle] = useState('');

    const submit = () => {
        if(title.trim()) {
            onSubmit(title);
            setTitle('');
        }
    }
    return (
        <View style={styles.container}>
            <TextInput 
                style={styles.input}
                value={title}
                onChangeText={setTitle}
                placeholder="Ajouter une nouvelle TodoList"
            />
            <Button 
                style={styles.button}
                title="Ajouter"
                onPress={submit}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        marginVertical: 15,
        flexDirection: "row",  // Alignement des éléments horizontalement
        alignItems: "center",  // Centrer les éléments verticalement
        paddingHorizontal: 10,
    },
    input: {
        flex: 1, 
        borderWidth: 1,
        borderColor: "#ccc", 
        borderRadius: 5,  
        paddingHorizontal: 10,  // Espacement horizontal à l'intérieur du champ
        paddingVertical: 8,  // Espacement vertical à l'intérieur du champ
        backgroundColor: "#f9f9f9",  
        marginRight: 10,
    },
});