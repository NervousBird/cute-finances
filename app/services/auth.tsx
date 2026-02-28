import { fbAuth } from "firebase/firebaseConfig"
import { onAuthStateChanged } from "firebase/auth"
import type { User } from "../types/user"

export const isAuth = (): Promise<boolean> => {
  return new Promise((res) => {
    const unsubscribe = onAuthStateChanged(fbAuth, (user) => {
      unsubscribe()
      res(!!user)
    })
  })
}
