import { Link } from "react-router-dom"
import { useContext } from "react"
import { FavoritesContext } from "../../context/FavoritesContext"
import "./Header.css"

function Header(){

const { fav } = useContext(FavoritesContext)

return(

<header className="header">

<div className="header__container">

<Link className="header__logo" to="/">
Users
</Link>

<Link className="header__fav" to="/favorites">
Favorites ({fav.length})
</Link>

</div>

</header>

)

}

export default Header