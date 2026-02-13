import { Button, TextField } from '@mui/material'
import React from 'react'

const Formm = () => {
  return (
    <div>
      <br /><br /><br />
        <TextField label="Name" variant='filled'/><br/><br/>
        <TextField label="Age" variant='filled'/><br/><br/>
        <TextField label="Department" variant='filled'/><br/><br/>
        <TextField label="Mark" variant='filled'/><br/><br/>
        <Button variant='contained'>Submitt</Button>
        
    </div>
  )
}

export default Formm