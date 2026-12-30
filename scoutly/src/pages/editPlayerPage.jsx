import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { getPlayerById, updatePlayer } from "../api/scoutly-api";
import AddPlayerForm from "../components/Form";
const EditPlayerPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [player, setPlayer] = useState(null);

    useEffect(() => {
        getPlayerById(id).then(player => {
            setPlayer(player);
        });
    }, [id]);

    const changeHandler = (event) => {
        setPlayer({ ...player, [event.target.name]: event.target.value });
    };

    const submitHandler = async (event) => {
        event.preventDefault();
        await updatePlayer(player);
        navigate("/players");
    };

    if (!player) {
        return <p>Loading player data...</p>;
    }

    return (
        <AddPlayerForm
            values={player}
            change={changeHandler}
            submit={submitHandler}
            buttonText="Save Changes"
        />
    );
};

export default EditPlayerPage;