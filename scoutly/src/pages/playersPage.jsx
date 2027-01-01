import Player from '../components/Player';
import AddPlayerForm from '../components/Form';
import { useState, useEffect } from 'react';
import { getPlayers, addPlayer, deletePlayer, updatePlayer } from "../api/scoutly-api";
import Grid from '@mui/material/Grid';
import Container from '@mui/material/Container';

function PlayersPage() {

  const [playerState, setPlayerState] = useState({ players: [] });

  useEffect(() => {
    getPlayers().then(players => {
      setPlayerState({ players: players });
    });
  }, []);

  const [formState, setFormState] = useState({
    name: "",
    position: "",
    club: "",
    age: "",
    rating: ""
  });

  //console.log(formState);


  const deleteHandler = (playerIndex) => {
    const players = [...playerState.players];
    const id = players[playerIndex]._id;
    players.splice(playerIndex, 1);
    deletePlayer(id);
    setPlayerState({ players });
  }

  const formChangeHandler = (event) => {
    let form = { ...formState };

    switch (event.target.name) {
      case "name":
        form.name = event.target.value;
        break;
      case "position":
        form.position = event.target.value;
        break;
      case "club":
        form.club = event.target.value;
        break;
      case "age":
        form.age = event.target.value;
        break;
      case "rating":
        form.rating = event.target.value;
        break;
      default:
        break;
    }
    setFormState(form);
  }

  const formSubmitHandler = async (event) => {
    event.preventDefault();
    const players = playerState.players ? [...playerState.players] : [];
    const form = { ...formState };
    const newPlayer = await addPlayer(form);
    players.push(newPlayer);
    setPlayerState({ players });
  }

  return (
    <>
      {/* Player Card Grid */}
      <Container maxWidth="md" component="main">
        <Grid
          container
          spacing={5}
          sx={{
            justifyContent: "center"
          }}
        >
          {playerState.players.map((player, index) => (
            <Player
              id={player._id}
              name={player.name}
              position={player.position}
              club={player.club}
              age={player.age}
              rating={player.rating}
              key={player._id}
              deletePlayer={() => deleteHandler(index)}
            />
          ))}
        </Grid>
      </Container>
      {/* End Player Card Grid */}

      {/* Footer - Add Player Form */}
      <Container
        component="footer"
        sx={{
          borderTop: (theme) => `1px solid ${theme.palette.divider}`,
          my: 6,
          py: 6,
        }}
      >
        <Grid container sx={{
          justifyContent: "center"
        }}>
          <AddPlayerForm
            submit={formSubmitHandler}
            change={formChangeHandler}
            values={formState}
            buttonText="Add Player"
          />
        </Grid>
      </Container>
      {/* End Footer */}

    </>
  );
}

export default PlayersPage;
