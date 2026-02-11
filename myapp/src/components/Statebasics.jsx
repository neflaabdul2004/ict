import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'

const Statebasics = () => {
    var[name,setName]=useState("")
    var[a,seta]=useState()

    const inputHandler=(e)=>{
        console.log(e.target.value)
        
       
        setName(e.target.value)
    }
    const submitHandler=()=> { 
        seta(name)
    }   
      

    
  return (
    <div><h3>Welcome {a}</h3>
    <TextField variant='outlined' onChange={inputHandler}/>
    <Button variant='contained' onClick={submitHandler}>Add</Button>

    </div>

  )
}

export default Statebasics