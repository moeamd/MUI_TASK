import React, { useState } from "react";
import { Typography, IconButton, Badge, Button } from "@mui/material";
import { styled } from "@mui/material/styles";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

const AddToCartButton = styled(Button)(({ theme }) => ({
  backgroundColor: "#2e7d32",
  color: "#fff",
  textTransform: "none",
  padding: "8px 16px",
  borderRadius: "8px",
  "&:hover": {
    backgroundColor: "#1b5e20",
  },
  marginRight: "8px",
}));

export default function ProductCard() {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = () => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <div
      style={{
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "16px",
        maxWidth: "300px",
        margin: "auto",
        background: "#fff",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        textAlign: "center",
      }}
    >
      <div style={{ textAlign: "right" }}>
        <IconButton>
          <Badge badgeContent={cartCount} color="primary">
            <ShoppingCartIcon />
          </Badge>
        </IconButton>
      </div>

      <img
        src="https://mui.com/static/images/cards/contemplative-reptile.jpg"
        alt="Product"
        style={{
          width: "100%",
          height: "180px",
          objectFit: "cover",
          borderRadius: "12px",
          marginBottom: "16px",
        }}
      />

      <Typography variant="h5" sx={{ mt: 1 }}>
        MUI Pro T-Shirt
      </Typography>
      <Typography
        variant="body2"
        sx={{ color: "text.secondary", mb: 2, mt: 1 }}
      >
        A high-quality T-shirt designed with Material UI style.
      </Typography>

      <div>
        <AddToCartButton
          startIcon={<ShoppingCartIcon />}
          onClick={handleAddToCart}
        >
          Add to Cart
        </AddToCartButton>

        <IconButton color="error">
          <FavoriteBorderIcon />
        </IconButton>
      </div>
    </div>
  );
}
