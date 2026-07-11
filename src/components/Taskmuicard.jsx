import React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import CardActions from "@mui/material/CardActions";

function Taskmuicard() {
  return (
    <Card
      sx={{
        width: 300,
        borderRadius: 3,
        boxShadow: 3,
      }}
    >
      <CardMedia
        component="img"
        height="200"
        image="/cupcakes.jpeg"
        alt="Cup Cake"
      />

      <CardContent>
        <Typography variant="h5">
          Cup Cake
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Soft, creamy and freshly baked cupcakes.
        </Typography>

        <Typography
          variant="h6"
          sx={{ color: "hotpink", mt: 2 }}
        >
          ₹150
        </Typography>
      </CardContent>

      <CardActions>
        <Button variant="contained">
          Buy Now
        </Button>

        <Button variant="outlined">
          Details
        </Button>
      </CardActions>
    </Card>
  );
}

export default Taskmuicard;