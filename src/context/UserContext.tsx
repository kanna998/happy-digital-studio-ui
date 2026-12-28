import { createContext, type Dispatch, type SetStateAction } from 'react'

export type User = {
  name: string
  loggedIn: boolean
}

type UserContextType = {
  user: User
  setUser: Dispatch<SetStateAction<User>>
}

export const UserContext = createContext<UserContextType | undefined>(undefined)
