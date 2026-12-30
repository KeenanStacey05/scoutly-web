import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { getPlayerById } from "../api/scoutly-api";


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
        <p>{player.name}</p>
    );
};

export default PlayerDetailsPage;