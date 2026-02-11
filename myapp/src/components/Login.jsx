import { Button, TextField } from '@mui/material'
import React from 'react'

const Login = () => {
  return (
    <div><h2>Login page</h2>
    <TextField label="Name" variant='filled'/><br/><br/>
    <TextField label="password" variant='filled'/><br/><br/>
    <Button variant="outlined">Login</Button>
    


    </div>
  )
}

export default Login