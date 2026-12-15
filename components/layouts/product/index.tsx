"use client";

import React from "react";
import Box from "@mui/material/Box";
import ProductHeader from "./components/ProductHeader";
import ProductHeroSection from "./components/ProductHeroSection";
import ProductStatementSection from "./components/ProductStatementSection";
import ProductHowItWorksSection from "./components/ProductHowItWorksSection";
import ProductRealProblemSection from "./components/ProductRealProblemSection";
import ProductPainPointsSection from "./components/ProductPainPointsSection";
import ProductFooter from "./components/ProductFooter";

const ProductLayout = () => {
  return (
    <Box
      component="main"
      sx={{
        width: "100%",
        minHeight: "100vh",
        bgcolor: "#FFFFFF",
      }}
    >
      <ProductHeader />
      <ProductHeroSection />
      <ProductStatementSection />
      <ProductHowItWorksSection />
      <ProductRealProblemSection />
      <ProductPainPointsSection />
      <ProductFooter />
    </Box>
  );
};

export default ProductLayout;
