import { createContext, useEffect, useState } from "react"

export const UsersContext = createContext()

export function UsersProvider({ children }) {

  const [list, setList] = useState([])
  const [search, setSearch] = useState("")

  useEffect(() => {

    let url = "https://dummyjson.com/users"

    if (search) {
      url = `https://dummyjson.com/users/search?q=${search}`
    }

    fetch(url)
      .then(res => res.json())
      .then(data => setList(data.users))

  }, [search])

  return (
    <UsersContext.Provider value={{ list, search, setSearch }}>
      {children}
    </UsersContext.Provider>
  )
}