/*import { TextInput } from "react-native";

const API_URL = 'http://graphql.unicaen.fr:4000' //C'est l'adresse où toutes les requetes vont être envoyés

//requete graphQL:
const SIGN_IN = `
    mutation SignIn($username: String!, $password: String!) {
        signIn(username: $username, password: $password) 
    }
` //On va executer la mutation signIn(modification) avec le nom d'utilisateur et password qu'on envoie($username, $password)
export default function signIn(username, password) {
    return (
        fetch(API_URL, {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify({
                query: SIGN_IN,
                variables: {
                    username: username,
                    password: password
                }
            })
        })
        .then(response => {
            return response.json()
        })
        .then(jsonResponse => {
            if (jsonResponse.erros != null) {
                throw jsonResponse.erros[0]
            }
            return jsonResponse.data.signIn()
        })
        .catch(error => {
            throw error
        })
    )
}*/