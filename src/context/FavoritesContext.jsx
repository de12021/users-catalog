import { createContext, useState } from "react"

export const FavoritesContext = createContext()

export function FavoritesProvider({ children }) {

  const [fav, setFav] = useState([])

  function add(user) {

    const exist = fav.find(i => i.id === user.id)

    if (!exist) {
      setFav([...fav, user])
    }

  }

  function remove(id) {
    setFav(fav.filter(i => i.id !== id))
  }

  return (
    <FavoritesContext.Provider value={{ fav, add, remove }}>
      {children}
    </FavoritesContext.Provider>
  )
}