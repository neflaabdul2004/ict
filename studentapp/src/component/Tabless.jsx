import { Table, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import React from 'react'

const Tabless = () => {
  return (
    <div>
      <br /><br /><br />
     <TableContainer >
        <Table border={1}>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell >Age</TableCell>
              <TableCell >Department</TableCell>
              <TableCell >Mark</TableCell>
            </TableRow>
            </TableHead>
            </Table>
            </TableContainer>
            
    </div>
  )
}

export default Tabless