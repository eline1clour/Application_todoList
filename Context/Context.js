import React, { createContext } from 'react';

// Créer les contextes pour le jeton et le nom d'utilisateur
export const TokenContext = React.createContext();
export const UsernameContext = React.createContext();

/*export default function ContextProvider({ children }) {
  // État pour gérer le jeton d'authentification et le nom d'utilisateur
  const [token, setToken] = useState("");  // Définir un jeton d'authentification (null si non connecté)
  const [username, setUsername] = useState(null);  // Définir un nom d'utilisateur (null si non connecté)

  return (
    // Fournisseur de contexte pour le jeton et le nom d'utilisateur
    <TokenContext.Provider value={[token, setToken]}>
      <UsernameContext.Provider value={[username, setUsername]}>
        {children}  {/* Permet de rendre les composants enfants accessibles avec le contexte 
      </UsernameContext.Provider>
    </TokenContext.Provider>
  );
}*/
