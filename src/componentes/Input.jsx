import React from "react";
import { useState } from "react";
import { Box, TextField, Button } from '@mui/material';

export const Input = ({ onSearch }) => {
    const [value, setValue] = useState('');

    const manejoEnvio = (e) => {
        e.preventDefault();
        if (value.trim()) {
            onSearch(value);
        }
    }
    return (

        <Box
            component="form"
            onSubmit={manejoEnvio}
            noValidate
            autoComplete="off"
            sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
        >
            <TextField
                id="filled-basic"
                label="Buscar"
                variant="filled"
                sx={{ input: { color: 'white' }, label: { color: 'white' }, backgroundColor: { color: 'white' } }}
                value={value}
                onChange={(e) => setValue(e.target.value)}
            />
            <Button variant="contained" type="submit">Buscar</Button>
        </Box>
    )
}