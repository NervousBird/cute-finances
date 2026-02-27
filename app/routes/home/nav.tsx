import { Link } from "react-router"
import Logout from "~/components/logout"
import "./styles.css"

type Props = {
  user: {
    displayName: string
  }
}

export default function Nav({ user }: Props) {

  return (
    <nav>
      <div className="nav-favicon-container">
        <Link to="/">Welcome Page</Link>
      </div>
      <div className="nav-links-container">
        <Link to="/home">Home</Link>
        <Link to="/home/finances">Finances</Link>
        <Link to="/home/summaries">Summaries</Link>
        <Link to="/home/user">User</Link>
      </div>
      <div className="nav-user-container">
        {user &&
          <Link to="/home/user">Welcome {user.displayName}</Link>
        }
        <Logout />
      </div>
    </nav>
  )
}
