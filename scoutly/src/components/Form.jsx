import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
const AddPlayerForm = (props) => {
  return (
    <Box
      component="form"
      sx={{
        "& .MuiOutlinedInput-root": { m: 1, width: "30ch" },
      }}
      onSubmit={props.submit}
    >
      <div>
        <TextField
          required
          id="outlined-required"
          name="name"
          label="Player Name"
          value={props.values.name}
          slotProps={{ inputLabel: { shrink: true } }}
          onChange={(event) => props.change(event)}
        />
      </div>

      <div>
        <TextField
          required
          select
          name="position"
          label="Position"
          value={props.values.position}
          slotProps={{ inputLabel: { shrink: true } }}
          onChange={(event) => props.change(event)}
        >
          <MenuItem value="Goalkeeper">Goalkeeper</MenuItem>
          <MenuItem value="Defender">Defender</MenuItem>
          <MenuItem value="Midfielder">Midfielder</MenuItem>
          <MenuItem value="Forward">Forward</MenuItem>
        </TextField>
      </div>

      <div>
        <TextField
          name="club"
          label="Club"
          value={props.values.club}
          slotProps={{ inputLabel: { shrink: true } }}
          onChange={(event) => props.change(event)}
        />
      </div>

      <div>
        <TextField
          required
          name="age"
          label="Age 15-45"
          value={props.values.age}
          slotProps={{ inputLabel: { shrink: true } }}
          type="number"
          onChange={(event) => props.change(event)}
        />
      </div>

      <div>
        <TextField
          required
          name="rating"
          label="Rating 1-10"
          value={props.values.rating}
          type="number"
          slotProps={{ inputLabel: { shrink: true } }}
          onChange={(event) => props.change(event)}
        />
      </div>

      <div>
        <Button
          type="submit"
          variant="contained"
          color="primary"
          sx={{
            m: 1,
            p: 1,
            width: "95%",
          }}
        >
          {props.buttonText}
        </Button>
      </div>
    </Box>
  );
};

export default AddPlayerForm;
