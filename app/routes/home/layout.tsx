import { Link, useOutletContext } from "react-router";

type OutletContext = {
  user: {
    displayName: string
    email: string
    uid: string
  }
}

export default function Layout() {
  const { user }: OutletContext = useOutletContext();

  return (
    <section>
      {user && <h2>Welcome {user.displayName}</h2>}
      <div>
        <Link to="/home/finances">Finances</Link>
        <Link to="/home/summaries">Summaries</Link>
        <Link to="/home/user">User</Link>
      </div>
    </section>
  );
}
