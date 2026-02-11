import { Button } from '@mui/material'
import React, { useState } from 'react'

const Counter = () => {
    var[count,setCount]=useState(0)
    
        
    const countHandler=()=>{
        setCount(count+1)
    }
    const countHandler1=()=>{
        setCount(count-1)
    }
  return (



    <div>
        <br/><br/>
        <h3>Count{count}</h3>

        <Button variant='contained'color="success" onClick={countHandler}>+</Button>&nbsp;&nbsp; 
         <Button variant='contained'color="error" onClick={countHandler1}>-</Button> 

        
    </div>
  )
}

export default Counter