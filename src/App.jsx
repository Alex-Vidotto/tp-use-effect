import React from "react";
import { useState } from "react";
import { Input } from "./componentes/Input.jsx";
import { CardPokemon } from "./componentes/Card.jsx";
import { useFetch } from "./hooks/useFetch.js"
import { Box, CircularProgress, Alert, Typography } from "@mui/material";

function App() {
  const [search, setSearch] = useState('');
  const url = `https://pokeapi.co/api/v2/pokemon/${search}`;
  const { data: pokemon, cargando, error } = useFetch(url);

  const handleSearch = (value) => {
    setSearch(value);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <Input onSearch={handleSearch} />
      <Box sx={{ width: '100%', mt: 4, display: 'flex', justifyContent: 'center' }}>
        {cargando && (
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
            <CircularProgress size={60} thickness={4} />
            <Typography variant="body1" color="text.secondary">
              Buscando Pokémon...
            </Typography>
          </Box>
        )}

        {error && (
          <Alert severity="error" variant="filled" sx={{ width: '100%', maxWidth: 400, borderRadius: 3 }}>
            <Typography variant="body1" color="text.secondary">
              No se encontro el pokimon
            </Typography>
          </Alert>
        )}

        {!cargando && !error && pokemon && (
          <CardPokemon pokemon={pokemon} />
        )}

        {!cargando && !error && !pokemon && (
          <p style={{ color: 'white' }}>No se ha ingresado ningun valor</p>
        )}
      </Box>
    </div>
  );
}

export default App
