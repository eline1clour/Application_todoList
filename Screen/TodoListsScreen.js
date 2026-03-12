import React, { useContext, useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { UsernameContext, TokenContext } from '../Context/Context';
import Input from '../components/UI/Input';
import { getTodoLists, createTodoList, deleteTodoList } from '../api/todoList'; 

export default function TodoListsScreen({ navigation }) {
  const [username, setUsername] = useContext(UsernameContext);
  const [token, setToken] = useContext(TokenContext);

  const [data, setData] = useState([]); //stockage des todoList
  const [isLoading, setIsLoading] = useState(true); //fonctionnalité de chargement
  
  useEffect(() => {
    if(token) {
      getTodoLists(username, token)
        .then((todoLists) => {
          console.log(todoLists);
          setData(todoLists);
          setIsLoading(false);  
        })
        .catch((err) => {
          console.log("Erreur lors de la récupération des todoLists", err);
          setIsLoading(false);
        });
    }
  }, [username, token]); // recharge si l'utilisateur et le token change

  const addTodoList = (title) => {
    createTodoList(username, title, token) 
      .then(newTodoList => {
        setData([...data, newTodoList]);
      })
      .catch((err) => {
        console.log("Erreur lors de l'ajout de la nouvelle todoList",err);
      });
  }
  
  const cancelTodoList = (id) => {
    deleteTodoList(id, token) 
      .then(() => {
        setData((prevData) => prevData.filter(todoList => todoList.id !== id));
      })
      .catch((err) => {
        console.log("Erreur lors de la suppression de la todoList");
      });
  }
  
  // Fonction pour gérer la navigation vers les détails d'une TodoList
  const NavigateToDetails = (todoListId, title) => {
      navigation.navigate('TodoDetail', { todoListId, title });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Liste des TodoLists :</Text>
      <Input onSubmit={addTodoList} />
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
        <View style={styles.todoListContainer}>
          <TouchableOpacity onPress={() => NavigateToDetails(item.id, item.title)}>
            <Text style={styles.todoListTitle}>{item.title}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => cancelTodoList(item.id)}>
            <Text style={styles.deleteIcon}>🗑️</Text>
          </TouchableOpacity>
        </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 50,
    paddingHorizontal: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  todoListContainer: {
    flexDirection: 'row',  // Affichage horizontal
    justifyContent: 'space-between',  // Espace entre le titre et l'icône de suppression
    alignItems: 'center',
    padding: 15,
    marginBottom: 15,
    backgroundColor: '#fff',
    borderRadius: 5,
    shadowColor: 'rgba(206, 23, 23, 1)',
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 2,
  },
  todoListTitle: {
    fontSize: 18,
    color: '#333',
  },
  deleteIcon: {
    fontSize: 22, 
  },
});
