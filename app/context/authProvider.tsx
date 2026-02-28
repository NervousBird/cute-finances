import { useState, useEffect } from "react"
import { fbAuth } from "firebase/firebaseConfig"
import { onAuthStateChanged  } from "firebase/auth";
import AuthContext from "./authContext"


export default function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<unknown | null>(null)
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(fbAuth, (user: unknown | null) => {
            setUser(user ? {
                displayName: user.displayName,
                email: user.email,
                uid: user.uid
            } : null)
        })
        return () => unsubscribe()
    }, [])

    return (
        <AuthContext.Provider value={{ user, setUser }}>
            {children}
        </AuthContext.Provider>
    )
}
