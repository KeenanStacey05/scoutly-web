import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { getPlayerById } from "../api/scoutly-api";
import { Container, Card, Typography, Button, Chip, Rating } from "@mui/material";


const PlayerDetailsPage = () => {
    const { id } = useParams();
    const [player, setPlayer] = useState(null);

    useEffect(() => {
        getPlayerById(id).then(player => {
            setPlayer(player);
        });
    }, [id]);

    if (!player) {
        return <p>Loading player data...</p>;
    }

    return (
        <Container maxWidth="sm">
            <Card sx={{ padding: "40px", mt: 4, textAlign: "center", borderTop: "6px solid", borderColor: "secondary.main" }}>
                <Typography variant="h4" component="h2" sx={{ fontWeight: 700, color: "primary.main"}}>
                    {player.name}
                </Typography>
                <Typography variant="body1" component="p">
                    Age: {player.age}
                </Typography>
                    <Chip label={player.position} color="secondary" sx={{ my: 2 }} />
                <Typography variant="body1" component="p">
                    Club: {player.club || "N/A"}
                </Typography>
                <Rating value={player.rating} max={10} readOnly sx={{ mt: 2 }} />
                <Typography variant="body1" component="p">
                    Rating: {player.rating}/10
                </Typography>
                <Button
                    variant="outlined"
                    component={Link}
                    to="/players"
                    sx={{ mt: 2 }}
                >
                    Back to Players Page
                </Button>
            </Card>
        </Container>
    );
};

export default PlayerDetailsPage;