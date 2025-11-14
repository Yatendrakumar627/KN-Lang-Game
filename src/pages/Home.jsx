import { Link as RouterLink } from "react-router-dom";
import { Typography, Stack, Button, Card, CardContent } from "@mui/material";

export default function Home() {
  return (
    <Stack spacing={2}>
      <Typography variant="h4" component="h1">KN-Lang Chronicles</Typography>
      <Typography variant="body1">Choose an assignment to play:</Typography>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
        <Button variant="contained" component={RouterLink} to="/adventure">Text Adventure Game</Button>
        <Button variant="outlined" component={RouterLink} to="/quiz">Quiz Master Game</Button>
      </Stack>
      <Card variant="outlined">
        <CardContent>
          <Typography variant="subtitle1">About</Typography>
          <Typography variant="body2">Two games implemented with modern React: a room-based Text Adventure and a Quiz Master with MCQ and scoring.</Typography>
        </CardContent>
      </Card>
    </Stack>
  );
}
