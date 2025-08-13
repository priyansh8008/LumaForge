import { SignUp } from '@clerk/nextjs'
import React from 'react'

const SignInPage = () => {
  return (
    <div className="pt-18 flex items-center justify-center min-h-screen">
          <SignUp />
        </div>
  )
}

export default SignInPage