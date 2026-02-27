import type { Route } from "./+types/welcome";
import { Link } from "react-router";
import SignUp from "../components/signup";
import SignIn from "../components/signin";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Finance App" },
    { name: "description", content: "Learning React from scratch" },
  ];
}

//  NOTE: load session storage or something for user data??

export default function Welcome() {

  return (
    <main className="welcome-container">
      <h1>Welcome</h1>

      <SignIn />
      <SignUp />

      <p></p>
      <Link to="/home">Home</Link>
    </main>
  );
}
