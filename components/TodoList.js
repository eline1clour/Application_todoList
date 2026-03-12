import React, { useEffect, useState } from "react";
import { StyleSheet, View, TextInput, Button, Text, FlatList, Switch } from 'react-native';

import todoData from '../Helpers/todoData';
import TodoItem from './TodoItem';

export default function TodoList(){
    // On crée un état local 'todos' dans le composant avec useState.
    // 'useState(todoData)' initialise cet état avec le tableau 'todoData'
    // - 'todos' contient la liste actuelle des tâches et peut changer au fil du temps.
    // - 'setTodos' est une fonction qui permet de modifier cette liste.
    // Chaque fois qu'on appelle 'setTodos' avec une nouvelle liste, React
    // "re-render" le composant : il recalculera le JSX et mettra à jour l'affichage
    // automatiquement pour refléter les changements (cocher, décocher, ajouter ou supprimer une tâche).
    
    const [todos, setTodos] = useState(todoData);
    
    // On calcule le nombre de tâches réalisées dans la liste
    // 'todos' est un tableau de tâches.
    // La méthode '.filter()' crée un nouveau tableau contenant uniquement les éléments qui 
    // satisfont la condition (ici item.done === true).
    // Ensuite, '.length' permet de compter combien d'éléments sont dans ce tableau filtré.
    // Résultat : 'doneCount' contient le nombre de tâches cochées (réalisées).
    const doneCount = todos.filter(item => item.done).length;

    //Fonction pour supprimer un item par id
    // newTodos contient la liste de toutes les tâches sauf celle dont l'id correspond à l'item à supprimer.
    // filter parcourt tous les éléments de todos et ne garde que ceux dont l'id est différent.
    const deleteTodo = (id) => {
        const newTodos = todos.filter(item => item.id !== id);
        setTodos(newTodos);
    };

    const[newTodoText, setNewTodoText] = useState('');

    // Fonction pour ajouter un nouvel item
    const addNewTodo = () => {
        if (newTodoText.trim() === '') return; //On ignore si le champ est vide
        
        //Génération d'un id unique
        //Pour que React puisse savoir quel item mettre à jour
        // Pour ajouter un nouvel item avec un id unique :
        // - Utilise le map pour récupérer tous les ids existants : todos.map(item => item.id)
        // - Calcule le maximum et ajoute 1 : Math.max(...tableauIds) + 1
        // - Créer le nouvel item avec ce nouvel id et done: false
        // - Mettre à jour la liste avec setTodos([...todos, nouvelItem])

        const monId = todos.length > 0 ? Math.max(...todos.map(item => item.id)) + 1 : 1;
        
        // Création d'un nouvel item avec l'id generée
        const newTodo = {
            id: monId,
            content: newTodoText,
            done: false
        };

        setTodos([...todos, newTodo]); // ajoute le nouvel item à la liste
        setNewTodoText(''); // reinitialise le TextInput pour de nouvelles saisies
    }

    return (
        <View>
            <Text>Tâches réalisées : {doneCount}</Text>
            
            <TextInput
                onChangeText={setNewTodoText} /* met à jour newTodoText à chaque frappe */
                placeholder='saisir ici un nouvel item' /* texte indicatif dans le champ vide */
                onSubmitEditing={addNewTodo} /* fonction à appeler quand l’utilisateur appuie sur Entrée */
                value={newTodoText} /* valeur affichée dans le champ (toujours synchronisée avec l'état) */
            />

            <FlatList
                style={{ paddingLeft: 10 }}
                data={todos}
                renderItem={({item}) => <TodoItem item={item} 
                setTodos={setTodos} todos={todos} 
                deleteTodo={deleteTodo}/>} />
        </View>
    )
}
const styles = StyleSheet.create({
    filterContainer: {
        flexDirection: 'row',   
    }
})