import { Card, CardContent, Typography, CardMedia, CardActionArea } from "@mui/material";

export const CardPokemon = ({ pokemon }) => {
    if (!pokemon || !pokemon.sprites) return null;

    return (
        <Card sx={{ maxWidth: 345 }}>
            <CardActionArea>
                <CardMedia
                    component="img"
                    height="140"
                    image={pokemon.sprites.front_default}
                    alt={pokemon.name}
                />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                        {pokemon.name}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        altura: {pokemon.height / 10} Mtrs
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        peso: {pokemon.weight / 10} Kg
                    </Typography>
                </CardContent>
            </CardActionArea>
        </Card>
    );
};