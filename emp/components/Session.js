"use client"
import React, { Children } from 'react'
import { Nav } from './Nav'
import { SessionProvider } from "next-auth/react"
const Session = ({children}) => {
  return (
      <SessionProvider>
        {children}
      </SessionProvider>
  )
}

export default Session
