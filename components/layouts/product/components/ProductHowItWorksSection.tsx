"use client";

import React from "react";
import Image from "next/image";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { Swiper, SwiperSlide } from "swiper/react";
import { Mousewheel } from "swiper/modules";
import "swiper/css";

const SLIDER_IMAGES = [
  { src: "/products/slider/Advantages.png", alt: "Elevatr Advantages", width: "540px" },
  { src: "/products/slider/Reviews.png", alt: "Elevatr Reviews", width: "340px" },
  { src: "/products/slider/Support.png", alt: "Elevatr Support", width: "340px" },
];

const ProductHowItWorksSection = () => {
  return (
    <Box
      component="section"
      sx={{
        bgcolor: "#FFFFFF",
        pt: { xs: 6, md: 10 },
        pb: { xs: 8, md: 12 },
        overflow: "hidden",
      }}
    >
      <Container maxWidth="xl">
        <Typography
          component="h2"
          sx={{
            fontFamily: "Poppins, sans-serif",
            fontSize: { xs: "2.5rem", sm: "3.5rem", md: "4.5rem" },
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
            color: "#4A4A4F",
            textAlign: { xs: "left", md: "right" },
            mb: 4,
          }}
        >
          How it works
        </Typography>

        <Swiper
          modules={[Mousewheel]}
          spaceBetween={20}
          slidesPerView="auto"
          resistanceRatio={0}
          mousewheel={{ enabled: true, releaseOnEdges: true }}
          style={{ width: "100%", height: "auto", overflow: "visible" }}
        >
          {SLIDER_IMAGES.map((item) => (
            <SwiperSlide key={item.src} style={{ width: "auto", height: "auto" }}>
              <Box
                sx={{
                  borderRadius: "20px",
                  overflow: "hidden",
                }}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={800}
                  height={380}
                  style={{
                    height: 380,
                    width: "auto",
                    display: "block",
                  }}
                />
              </Box>
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </Box>
  );
};

export default ProductHowItWorksSection;
