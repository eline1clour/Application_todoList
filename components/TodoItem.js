import React, { useState, useEffect } from "react";
import { Image, View, Text, StyleSheet, Switch, TouchableOpacity } from 'react-native';


export default function TodoItem(props) {
    console.log(props.item);
    const [done, setDone] = useState(props.item.done);

    //Fonction qui met à jour l'état
    function toggleSwitch(newState) {
        setDone(newState);

        // Ici, on met à jour la liste complète des todos dans le parent quand on coche/décoche un item.
        // 'todos.map(...)' parcourt tous les éléments du tableau 'todos' et crée un nouveau tableau.
        // Pour chaque 'todo' :
        //   - si 'todo.id === item.id' (c'est-à-dire la tâche sur laquelle on a cliqué),
        //     on retourne un nouvel objet avec toutes les propriétés de 'todo' mais avec 'done' mis à jour à 'state'
        //     grâce à la syntaxe '{ ...todo, done: state }' (on copie tout l'objet et on change juste 'done').
        //   - sinon, on retourne le 'todo' tel quel.
        // 'map' retourne donc un nouveau tableau où seule la tâche modifiée est changée.
        // Enfin, on appelle 'setTodos(newTodos)' pour mettre à jour l'état dans le parent,
        // ce qui déclenche un re-render et met à jour l'affichage de la liste et du compteur.

        const newTodos = props.todos.map(todo => todo.id === props.item.id ? { ...todo, done: newState} : todo);
        props.setTodos(newTodos);
    };

    const handleDelete = () => {
        props.deleteTodo(props.item.id);
    };

    return (
        <View style={styles.content}>
            <Switch value={done} onValueChange={toggleSwitch} />
            <Text style={[styles.text_item, { textDecorationLine: done ? 'line-through' : 'none' }]}>{props.item.content}</Text>
            <TouchableOpacity onPress={handleDelete}>
                <Image source={require('../assets/trash-can-outline.png')} style={{ height: 24, width: 24 }} />
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    content: {
        flexDirection: 'row'
    },
    text_item: {
        marginLeft: 10,
        width: 150
    }
})