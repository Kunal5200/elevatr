"use client";

import React from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { ProductColor } from "@/utils/enum";
import Reveal from "./Reveal";

const ProductStatementSection = () => {
  return (
    <Box
      component="section"
      sx={{
        bgcolor: "#FFFFFF",
        py: { xs: 6, md: 10 },
      }}
    >
      <Container maxWidth="lg">
        <Box>
          <Reveal>
          <Typography
            component="h2"
            sx={{
              fontFamily: "Poppins, sans-serif",
              fontSize: { xs: "2rem", sm: "2.75rem", md: "62px" },
              fontWeight: 400,
              lineHeight: 1.08,
              letterSpacing: { xs: "-0.025em", md: "-3.41px" },
              color: ProductColor.INK,
              mb: 2.5,
            }}
          >
            We might not be your
            <br />
            first, but we&apos;ll certainly be
            <br />
            <Box component="span" sx={{ color: ProductColor.PURPLE }}>
              your last
            </Box>{" "}
            🌼
          </Typography>

          <Typography
            sx={{
              fontFamily: '"Cochocib Script Free", var(--font-vegan-days), cursive',
              fontSize: { xs: "2.5rem", sm: "3.5rem", md: "92px" },
              fontWeight: 400,
              color: ProductColor.INK,
              lineHeight: { xs: 1.1, md: "30px" },
              letterSpacing: "0px",
              whiteSpace: { md: "nowrap" },
              my: { md: 2.5 },
              mb: 1.5,
            }}
          >
            we&apos;ll keep this ridiculously short.
          </Typography>

          <Typography
            sx={{
              fontFamily: "Poppins, sans-serif",
              fontSize: { xs: "0.95rem", md: "22px" },
              fontStyle: "italic",
              fontWeight: 600,
              lineHeight: { xs: 1.4, md: "30px" },
              letterSpacing: "0px",
              color: ProductColor.INK,
            }}
          >
            (Straight from the chefs who cooked{" "}
            <Box component="span" sx={{ color: ProductColor.PURPLE }}>
              elevatr
            </Box>
            ).
          </Typography>
          </Reveal>
        </Box>
      </Container>
    </Box>
  );
};

export default ProductStatementSection;
