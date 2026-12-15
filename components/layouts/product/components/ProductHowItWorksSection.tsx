"use client";

import React from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { Swiper, SwiperSlide } from "swiper/react";
import { Mousewheel } from "swiper/modules";
import "swiper/css";
import { ProductColor } from "@/utils/enum";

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
          {/* Slide 1: You check the dashboard */}
          <SwiperSlide style={{ width: "300px", height: "auto" }}>
            <Box
              sx={{
                height: 360,
                borderRadius: "20px",
                p: 3,
                bgcolor: "#18181B",
                color: "#FFFFFF",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                backgroundImage:
                  "linear-gradient(180deg, rgba(24,24,27,0.35) 0%, rgba(9,9,11,0.92) 100%), radial-gradient(circle at 75% 25%, rgba(124, 93, 250, 0.25), transparent 60%)",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                <Box
                  component="svg"
                  viewBox="0 0 24 24"
                  sx={{ width: 18, height: 18, fill: "#FFFFFF" }}
                >
                  <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
                </Box>
                <Typography sx={{ fontSize: "1rem", fontWeight: 700 }}>
                  elevatr
                </Typography>
              </Box>

              <Typography
                sx={{
                  fontFamily: "Poppins, sans-serif",
                  fontSize: "1.35rem",
                  fontWeight: 600,
                  lineHeight: 1.25,
                }}
              >
                You check the
                <br />
                dashboard.
              </Typography>
            </Box>
          </SwiperSlide>

          {/* Slide 2: We do the heavy lifting */}
          <SwiperSlide style={{ width: "300px", height: "auto" }}>
            <Box
              sx={{
                height: 360,
                borderRadius: "20px",
                p: 3,
                bgcolor: "#000000",
                color: "#FFFFFF",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                overflow: "hidden",
              }}
            >
              {/* Stylized keyboard */}
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "repeat(6, 1fr)",
                  gap: 0.6,
                  p: 1.2,
                  bgcolor: "#18181B",
                  borderRadius: "12px",
                  border: "1px solid #27272A",
                  transform: "rotate(-10deg) translate(16px, -8px)",
                }}
              >
                {Array.from({ length: 18 }).map((_, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      height: 20,
                      borderRadius: "4px",
                      bgcolor: idx === 10 ? "#A3E635" : idx % 3 === 0 ? "#D4D4D8" : "#52525B",
                    }}
                  />
                ))}
              </Box>

              <Box>
                <Typography
                  sx={{
                    fontFamily: "Poppins, sans-serif",
                    fontSize: "1.35rem",
                    fontWeight: 600,
                    lineHeight: 1.25,
                    mb: 1.2,
                  }}
                >
                  We do the
                  <br />
                  heavy lifting.
                </Typography>
                <Typography sx={{ fontSize: "0.78rem", color: "#A1A1AA", lineHeight: 1.5 }}>
                  Scans career pages, matches your skills, and tailors every application.
                </Typography>
              </Box>
            </Box>
          </SwiperSlide>

          {/* Slide 3: One click, Done */}
          <SwiperSlide style={{ width: "460px", height: "auto" }}>
            <Box
              sx={{
                height: 360,
                borderRadius: "20px",
                p: { xs: 3, md: 4 },
                bgcolor: ProductColor.PURPLE,
                color: "#FFFFFF",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <Box>
                <Typography
                  sx={{
                    fontFamily: "Poppins, sans-serif",
                    fontSize: "1.65rem",
                    fontWeight: 600,
                    lineHeight: 1.2,
                    mb: 2,
                  }}
                >
                  One click,
                  <br />
                  Done.
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.85rem",
                    opacity: 0.92,
                    lineHeight: 1.55,
                    maxWidth: 320,
                  }}
                >
                  Hit approve to apply.
                  <br />
                  Everything your resume version, receipt, and recruiter replies stays saved in one
                  place.
                </Typography>
              </Box>

              <Box>
                <Button
                  variant="contained"
                  disableElevation
                  sx={{
                    bgcolor: "#09090B",
                    color: "#FFFFFF",
                    borderRadius: "999px",
                    px: 2.5,
                    py: 1,
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                    "&:hover": { bgcolor: "#18181B" },
                  }}
                >
                  SOON AT SERVICE ❤️
                </Button>
              </Box>
            </Box>
          </SwiperSlide>
          {/* Slide 4: Tailored resumes */}
          <SwiperSlide style={{ width: "300px", height: "auto" }}>
            <Box
              sx={{
                height: 360,
                borderRadius: "20px",
                p: 3,
                bgcolor: "#F4F4F5",
                color: ProductColor.INK,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                border: "1px solid #E4E4E7",
              }}
            >
              <Box
                sx={{
                  alignSelf: "flex-start",
                  px: 1.5,
                  py: 0.5,
                  borderRadius: "999px",
                  bgcolor: ProductColor.PURPLE_TINT,
                  color: ProductColor.PURPLE,
                  fontSize: "0.75rem",
                  fontWeight: 700,
                }}
              >
                ATS-READY
              </Box>
              <Box>
                <Typography
                  sx={{
                    fontFamily: "Poppins, sans-serif",
                    fontSize: "1.35rem",
                    fontWeight: 600,
                    lineHeight: 1.25,
                    mb: 1.2,
                  }}
                >
                  Tailored
                  <br />
                  resumes.
                </Typography>
                <Typography sx={{ fontSize: "0.78rem", color: ProductColor.INK_MUTED, lineHeight: 1.5 }}>
                  Every bullet point is matched to the exact role using your verified experience.
                </Typography>
              </Box>
            </Box>
          </SwiperSlide>

          {/* Slide 5: Real-time tracking */}
          <SwiperSlide style={{ width: "300px", height: "auto" }}>
            <Box
              sx={{
                height: 360,
                borderRadius: "20px",
                p: 3,
                bgcolor: "#18181B",
                color: "#FFFFFF",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <Box
                sx={{
                  alignSelf: "flex-start",
                  px: 1.5,
                  py: 0.5,
                  borderRadius: "999px",
                  bgcolor: "rgba(163, 230, 53, 0.16)",
                  color: "#A3E635",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                }}
              >
                LIVE STATUS
              </Box>
              <Box>
                <Typography
                  sx={{
                    fontFamily: "Poppins, sans-serif",
                    fontSize: "1.35rem",
                    fontWeight: 600,
                    lineHeight: 1.25,
                    mb: 1.2,
                  }}
                >
                  Real-time
                  <br />
                  tracking.
                </Typography>
                <Typography sx={{ fontSize: "0.78rem", color: "#A1A1AA", lineHeight: 1.5 }}>
                  Follow every application status and recruiter reply from one clean timeline.
                </Typography>
              </Box>
            </Box>
          </SwiperSlide>
        </Swiper>
      </Container>
    </Box>
  );
};

export default ProductHowItWorksSection;
