import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardHeader from "@mui/material/CardHeader";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import DeleteIcon from "@mui/icons-material/Delete";
import Chip from "@mui/material/Chip";
import EditIcon from "@mui/icons-material/Edit";
import { Link } from "react-router";
import VisibilityIcon from "@mui/icons-material/Visibility";
const Player = (props) => {

  return (
    <Grid key={props.id} size={{ xs: 12, sm: 6, md: 4 }}>
      <Card
        sx={{
          backgroundColor: "primary.light",
          borderRadius: "3px",
          padding: "20px",
          border: "1px solid",
          borderColor: "primary.main",
          boxShadow: 3,
        }}
      >
        <CardHeader
          title={props.name}
          sx={{
            backgroundColor: "white",
            borderRadius: "3px",
            padding: "20px",
            textAlign: "center",
            "& .MuiCardHeader-title": {
              fontWeight: 700,
              textTransform: "uppercase",
            },
          }}
        />

        <CardContent>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "baseline",
              mb: 2,
              gap: 2,
              padding: "20px",
            }}
          >
            <Chip
              label={props.position}
              size="small"
              sx={{ fontWeight: 600 }}
            />
            <Typography component="p" variant="subtitle2" color="text.primary">
              Age: {props.age}
            </Typography>
          </Box>

          <Typography
            component="p"
            variant="subtitle1"
            align="center"
          >
            Club: {props.club}
          </Typography>

          <Typography
            component="p"
            variant="subtitle1"
            align="center"
          >
            Rating: {props.rating}/10
          </Typography>
        </CardContent>

        <CardActions
          sx={{
            justifyContent: "space-between",
            padding: "20px",
          }}
        >
          <Button
            component={Link}
            to={`/players/${props.id}`}
            variant="contained"
            size="small"
            startIcon={<VisibilityIcon />}
            sx={{ borderRadius: 5, textTransform: "none" }}
          >
            View
          </Button>

          <Button
            component={Link}
            to={`/players/${props.id}/edit`}
            variant="contained"
            size="small"
            startIcon={<EditIcon />}
            sx={{ borderRadius: 5, textTransform: "none" }}
          >
            Edit
          </Button>

          <Button
            variant="contained"
            size="small"
            color="error"
            startIcon={<DeleteIcon />}
            onClick={props.deletePlayer}
            sx={{ borderRadius: 5, textTransform: "none" }}
          >
            Delete
          </Button>
        </CardActions>
      </Card>
    </Grid>
  );
};

export default Player;
