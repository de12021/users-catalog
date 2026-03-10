import { useContext, useMemo, useState } from "react"
import { UsersContext } from "../context/UsersContext"
import UserCard from "../components/UserCard/UserCard"

function Home(){

const { list, search, setSearch } = useContext(UsersContext)

const [age,setAge] = useState("")

const users = useMemo(()=>{

if(!age) return list

return list.filter(i => i.age <= age)

},[list,age])

return(

<div className="container">

<div className="filters">

<input
value={search}
onChange={e=>setSearch(e.target.value)}
placeholder="Search users"
/>

<input
value={age}
onChange={e=>setAge(e.target.value)}
placeholder="Max age"
/>

</div>

{users.length===0 && <p>Пользователи не найдены</p>}

<div className="users">

{users.map(i=>(
<UserCard key={i.id} user={i}/>
))}

</div>

</div>

)

}

export default Home