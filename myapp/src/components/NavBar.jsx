import { AppBar, Button,  Toolbar, Typography } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <div>
        <AppBar>
            <Toolbar>
                <h3>Myapp</h3>
                <Link to="/login">
              <Button variant="contained" color='secondary'>Login</Button>
              </Link> &nbsp;&nbsp;
              <Link to="/signup">
               <Button variant="contained" color='success'>SignUp</Button>
               </Link>&nbsp;&nbsp;
               <Link to="/data">
               <Button variant="contained" color='primary'>Data</Button>
               </Link>&nbsp;&nbsp;
               <Link to="/statebasics">
               <Button variant="contained" color='info'>StateBasics</Button>
               
               </Link>&nbsp;&nbsp;
               <Link to="/counter">
               <Button variant="contained" color='warning'>Counter</Button>
               
               </Link>&nbsp;&nbsp;
               <Link to="/name">
               <Button variant="contained" color='error'>Name</Button>
               </Link>&nbsp;&nbsp;
               <Link to="/cardsget">
               <Button variant="contained"color='secondary'>Cards</Button>
               </Link>&nbsp;&nbsp;
               <Typography variant="h6" component="div" sx={{flexGrow:1}}>news</Typography>
            </Toolbar>
        </AppBar><br /><br />


    </div>
  )
}

export default NavBar