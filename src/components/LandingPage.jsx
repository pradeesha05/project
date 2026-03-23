import React from "react";
import { Box, Typography, IconButton } from "@mui/material";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

const LandingPage = ({ onEnter }) => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        backgroundImage:
          "url('https://wallpapercave.com/wp/wp2649841.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Box
        sx={{
          textAlign: "center",
          backgroundColor: "rgba(0,0,0,0.6)",
          p: 4,
          borderRadius: 3,
          boxShadow: "0 10px 30px rgba(0,0,0,0.7)",
        }}
      >
        {/* Travel Emoji */}
        <Typography sx={{ fontSize: 32, mb: 1 }}>
          ✈️
        </Typography>

        <Typography
          variant="h4"
          sx={{ color: "white", mb: 3, fontWeight: "bold" }}
        >
          PERSONALISED TRAVEL
          <br />
          PLANNING SYSTEM
        </Typography>

        <IconButton
          onClick={onEnter}
          sx={{
            bgcolor: "#0f9d58",
            color: "white",
            "&:hover": { bgcolor: "#0c7c46" },
          }}
        >
          <ArrowForwardIosIcon />
        </IconButton>
      </Box>
    </Box>
  );
};

export default LandingPage;

