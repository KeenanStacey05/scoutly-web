import { useParams } from "react-router";

const EditPlayerPage = () => {
    const { id } = useParams();

    return <p>Editing player: {id}</p>;
};

export default EditPlayerPage;