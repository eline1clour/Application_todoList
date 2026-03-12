// Screen/TodoDetailScreen.js
import React, { useState, useEffect, useContext } from 'react';
import { View, Text, StyleSheet, FlatList, Switch, TouchableOpacity, Button } from 'react-native';
import { updateTodo, createTodo, deleteTodo, getTodos } from '../api/todo';
import { TokenContext } from '../Context/Context';
import InputItem from '../components/UI/InputItem';

export default function TodoDetailScreen({ route, navigation }) {
  const { todoListId, title } = route.params;  // Récupérer l'ID de la TodoList et le titre
  const [token, setToken] = useContext(TokenContext);
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState([]);  // Stockage des TodoItems

  const [filter, setFilter] = useState('all');  // État pour gérer le filtre des tâches
  const completedTasksCount = data.filter((item) => item.done).length;// Calculer le nombre de tâches terminées

  useEffect(() => {
    if(todoListId && token) {
      getTodos(todoListId, token)
        .then(todoItems => {
          setData(todoItems);  
          setIsLoading(false);  
        })
        .catch(err => {
          console.log("Erreur de récupération des TodoItems", err);
          setIsLoading(false);
        })
    }
  }, [todoListId, token])

  const addTodoItem = (content) =>{ 
    if(token && todoListId) {
      createTodo(content, todoListId, token)
          .then(newTodoItem => {
            setData([...data, newTodoItem]);
          })
          .catch((err) => {
            console.log("Erreur lors de l'ajout du todoItem: ",err.message);
          });
    }
  }
  
  const cancelTodoItem = (id) => {
    if(token) {
      deleteTodo(id,token)
        .then(() => {
          setData((prevData) => prevData.filter(todoItem => todoItem.id !== id));
        })
        .catch((err) => {
          console.log("Erreur lors de la suppression du todoItem");
        });
    }
  }

  const updateTaskDone = (todoId, done) => {
    if(token) {
      updateTodo(todoId, done, token)
        .then(updatedTodo => {
          setData(prevData => 
            prevData.map(todo => 
              todo.id === todoId ? {...todo, done: updatedTodo.done} : todo
            )
          );
        }) 
    }
  }

  // Si la tâche n'est pas encore chargée, on affiche "Chargement..."
  if (isLoading) {
    return (
      <View>
        <Text>Chargement...</Text>
      </View>
    )
  }
//{}
//[]
  const checkAll = () => {
    setData(data.map(todo => ({ ...todo, done: true })));  // Met toutes les tâches à done: true
  };
  const checkNone = () => {
    setData(data.map(todo => ({ ...todo, done: false })));  // Met toutes les tâches à done: false
  };
  // Filtrer les tâches selon l'état du filtre
  const filteredTodos = data.filter((item) => {
    if (filter === 'completed') {
      return item.done;  // Afficher uniquement les tâches terminées
    } else if (filter === 'inProgress') {
      return !item.done;  // Afficher uniquement les tâches non terminées
    } else {
      return true;  // Afficher toutes les tâches
    }
  });

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{title}</Text>
      {/* Afficher le nombre de tâches terminées */}
      <Text style={styles.counter}>Les Tâches terminées: {completedTasksCount}</Text>
      <InputItem onSubmit={addTodoItem} />
      <FlatList
        data={filteredTodos}  // Utiliser la liste filtrée
        keyExtractor={(item) => item.id.toString()}  // Convertir id en chaîne de caractères
        renderItem={({ item }) => (
          <View style={styles.todoItemContainer}>
            <Text style={styles.content}>{item.content}</Text>
            <Switch
              value={item.done}
              onValueChange={(newValue) => updateTaskDone(item.id, newValue)}
              trackColor={{ false: "#ccc", true: "#4CAF50" }} // Vert pour "fait", gris pour "à faire"
              thumbColor={item.done ? "#4CAF50" : "#f4f3f4"}  // Vert pour "fait", gris clair pour "à faire"
            />
            <TouchableOpacity onPress={() => cancelTodoItem(item.id)}>
              <Text style={styles.deleteIcon}>🗑️</Text>
            </TouchableOpacity>
          </View>
        )}
      />
      {/* Boutons pour filtrer les tâches */}
      <View style={styles.filterButtons}>
        <Button style={styles.Buttons} title="Tout cocher" onPress={checkAll}/>
        <Button style={styles.Buttons} title="Tout décocher" onPress={checkNone} />
        <Button style={styles.Buttons} title="Tout afficher" onPress={() => setFilter('all')} />
        <Button style={styles.Buttons} title="En cours" onPress={() => setFilter('inProgress')} />
        <Button style={styles.Buttons} title="Terminées" onPress={() => setFilter('completed')}  />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f4f4f4',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  todoItemContainer: {
    flexDirection: 'row',  // Afficher les éléments sur une ligne côte à côte
    justifyContent: 'space-between',  // Espacer le contenu et l'état
    alignItems: 'center',  // Alignement des éléments au centre de la ligne
    backgroundColor: '#fff',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
    shadowColor: 'rgba(206, 23, 23, 1)', //Rouge, vert, bleu, ombre
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 2,
  },
  content: {
    fontSize: 16,
    flex: 1,
  },
  deleteIcon: {
    fontSize: 22, 
  },
  filterButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  Buttons: {
    color: "green",
    backgroundColor: "white",
    borderColor: "green",
  },
});
