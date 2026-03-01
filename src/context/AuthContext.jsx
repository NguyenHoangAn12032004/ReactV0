"use client"

import { createContext, useContext, useState, useEffect } from "react"
import { v4 as uuidv4 } from "uuid"

// Create context
const AuthContext = createContext()

// Sample user data
const sampleUsers = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    password: "password123",
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    password: "password123",
  },
]

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Check for existing session on load
  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  // Login function
  const login = (email, password) => {
    setError(null)

    // Find user with matching credentials
    const foundUser = sampleUsers.find((u) => u.email === email && u.password === password)

    if (foundUser) {
      // Create a user object without the password
      const { password, ...userWithoutPassword } = foundUser

      // Store user in state and localStorage
      setUser(userWithoutPassword)
      localStorage.setItem("user", JSON.stringify(userWithoutPassword))
      return true
    } else {
      setError("Invalid email or password")
      return false
    }
  }

  // Register function
  const register = (name, email, password) => {
    setError(null)

    // Check if email already exists
    if (sampleUsers.some((u) => u.email === email)) {
      setError("Email already in use")
      return false
    }

    // Create new user
    const newUser = {
      id: uuidv4(),
      name,
      email,
      password,
    }

    // Add to sample users (in a real app, this would be a database operation)
    sampleUsers.push(newUser)

    // Login the new user
    return login(email, password)
  }

  // Logout function
  const logout = () => {
    setUser(null)
    localStorage.removeItem("user")
  }

  // Context value
  const value = {
    user,
    loading,
    error,
    login,
    register,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
