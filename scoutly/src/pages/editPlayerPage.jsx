import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { getPlayerById } from "../api/scoutly-api";

const EditPlayerPage = () => {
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

    return <p>Editing player: {player.name}</p>;
};

export default EditPlayerPage;