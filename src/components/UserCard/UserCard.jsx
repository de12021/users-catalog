import { useContext } from "react"
import { FavoritesContext } from "../../context/FavoritesContext"
import "./UserCard.css"

function UserCard({user}){

const { add } = useContext(FavoritesContext)

return(

<div className="user">

<img className="user__img" src={user.image} alt=""/>

<h3 className="user__name">
{user.firstName} {user.lastName}
</h3>

<p className="user__age">
Age: {user.age}
</p>

<p className="user__email">
{user.email}
</p>

<button
className="user__btn"
onClick={()=>add(user)}
>
Add to favorites
</button>

</div>

)

}

export default UserCard