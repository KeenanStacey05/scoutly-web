import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import { getPlayerById } from "../api/scoutly-api";
import { Container, Card, Typography, Button } from "@mui/material";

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
            <Card sx={{ padding: "20px", textAlign: "center" }}>
                <Typography variant="h5" component="h2">
                    {player.name}
                </Typography>
                <Typography variant="body1" component="p">
                    Age: {player.age}
                </Typography>
                <Typography variant="body1" component="p">
                    Position: {player.position}
                </Typography>
                <Typography variant="body1" component="p">
                    Club: {player.club || "N/A"}
                </Typography>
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