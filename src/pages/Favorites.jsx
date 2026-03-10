import { useContext } from "react"
import { FavoritesContext } from "../context/FavoritesContext"

function Favorites(){

const { fav, remove } = useContext(FavoritesContext)

return(

<div className="container">

<h2>Favorites</h2>

{fav.length===0 && <p>No favorites yet</p>}

<div className="users">

{fav.map(i=>(

<div key={i.id} className="user">

<img className="user__img" src={i.image} alt=""/>

<h3>{i.firstName} {i.lastName}</h3>

<button
className="user__btn"
onClick={()=>remove(i.id)}
>
Remove
</button>

</div>

))}

</div>

</div>

)

}

export default Favorites