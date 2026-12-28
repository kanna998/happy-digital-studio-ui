import { useState, type ReactNode } from 'react'
import { UserContext, type User } from './UserContext'

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>({ name: '', loggedIn: false })
  return <UserContext.Provider value={{ user, setUser }}>{children}</UserContext.Provider>
}
