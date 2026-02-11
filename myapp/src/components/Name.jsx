import { Button } from '@mui/material'
import React, { useState } from 'react'

const Name = () => {
    var[name,setName]=useState("")

    const name1=(e)=>{
        console.log(e.target.value)
        setName("React")
    }
    const name2=(e)=>{
        console.log(e.target.value)
        setName("Angular")
    }
    const name3=(e)=>{
        console.log(e.target.value)
        setName("python")
    }
    
  return (
    <div>
        <br/><br/>
        <h3>Welcom To {name}</h3>
        <Button variant='contained'color="secondary" onClick={name1}>React</Button>&nbsp;&nbsp;
        <Button variant='contained'color="error" onClick={name2}>Angular</Button>&nbsp;&nbsp;
        <Button variant='contained'color="inherit" onClick={name3}>python</Button>
    </div>
  )
}

export default Name