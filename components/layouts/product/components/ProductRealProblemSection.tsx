"use client";

import React from "react";
import Image from "next/image";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { ProductColor } from "@/utils/enum";
import Reveal from "./Reveal";

const ProductRealProblemSection = () => {
  return (
    <Box
      component="section"
      sx={{
        bgcolor: "#FFFFFF",
        py: { xs: 4, md: 6 },
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            bgcolor: "#F4F4F5",
            borderRadius: { xs: "28px", md: "40px" },
            px: { xs: 2.5, sm: 5, md: 8 },
            pt: { xs: 6, md: 10 },
            pb: 0,
            textAlign: "center",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <Reveal>
          <Box sx={{ position: "relative", display: "inline-block", zIndex: 2 }}>
            <Typography
              component="h2"
              sx={{
                fontFamily: "Poppins, sans-serif",
                fontSize: { xs: "2.2rem", sm: "3.5rem", md: "5rem" },
                fontWeight: 700,
                letterSpacing: "-0.03em",
                color: "#4A4A4F",
                lineHeight: 1.05,
              }}
            >
              The Real Problem
            </Typography>
            <Typography
              sx={{
                fontFamily: '"Cochocib Script Free", var(--font-vegan-days), cursive',
                fontSize: { xs: "2rem", sm: "2.8rem", md: "4rem" },
                color: ProductColor.PURPLE,
                position: { xs: "static", sm: "absolute" },
                right: { sm: -80, md: -130 },
                bottom: { sm: -42, md: -58 },
                transform: { sm: "rotate(-6deg)" },
                lineHeight: 1,
              }}
            >
              is fixed!
            </Typography>
          </Box>
          </Reveal>

          <Reveal delay={150} y={36}>
          <Box
            sx={{
              position: "relative",
              mx: "auto",
              mt: { xs: 2, md: -2 },
              maxWidth: 720,
              width: "100%",
              zIndex: 1,
            }}
          >
            <Image
              src="/products/iphone_duo.png"
              alt="Elevatr dashboard on tablet"
              width={720}
              height={480}
              style={{
                width: "100%",
                height: "auto",
                display: "block",
                objectFit: "contain",
              }}
            />
          </Box>
          </Reveal>
        </Box>
      </Container>
    </Box>
  );
};

export default ProductRealProblemSection;
