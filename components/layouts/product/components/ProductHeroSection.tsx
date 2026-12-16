"use client";

import React from "react";
import Image from "next/image";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import AvatarGroup from "@mui/material/AvatarGroup";
import BoltIcon from "@mui/icons-material/Bolt";
import PublicIcon from "@mui/icons-material/Public";
import { ProductColor } from "@/utils/enum";
import Reveal from "./Reveal";

const ProductHeroSection = () => {
  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        overflow: "hidden",
        bgcolor: "#FFFFFF",
        pt: { xs: 14, md: 18 },
        pb: { xs: 8, md: 12 },
      }}
    >
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
        <Box >
          <Reveal delay={0}>
          <Typography
            component="h1"
            sx={{
              fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',
              fontSize: { xs: "3rem", sm: "4.75rem", md: "6.5rem", lg: "110px" },
              fontWeight: 700,
              lineHeight: { xs: 1.02, lg: "111.3px" },
              letterSpacing: { xs: "-0.03em", lg: "-3.63px" },
              color: ProductColor.PURPLE,
              mb: 3,
            }}
          >
            Your career,
            <Box
              component="span"
              sx={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: { xs: 30, md: 52 },
                height: { xs: 30, md: 52 },
                borderRadius: "50%",
                bgcolor: ProductColor.PURPLE,
                color: ProductColor.BOLT_LIME,
                mx: 0.75,
                verticalAlign: "super",
              }}
            >
              <BoltIcon sx={{ fontSize: { xs: 18, md: 30 } }} />
            </Box>{" "}
            <Box
              component="span"
              sx={{
                bgcolor: ProductColor.PURPLE_TINT,
                px: 1.2,
                py: 0.2,
                display: "inline-block",
                transform: "rotate(2deg)",
              }}
            >
              Entirely
            </Box>
            <br />
            in{" "}
            <Box
              component="span"
              sx={{
                bgcolor: ProductColor.HIGHLIGHT_GREY,
                px: 1.2,
                py: 0.2,
                display: "inline-block",
                mt: 0.5,
                transform: "rotate(-1.5deg)",
              }}
            >
              motion.
            </Box>
            <Box
              component="span"
              sx={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: { xs: 28, md: 48 },
                height: { xs: 28, md: 48 },
                borderRadius: "50%",
                bgcolor: ProductColor.PURPLE_BADGE_BG,
                color: ProductColor.PURPLE,
                ml: 1.5,
                verticalAlign: "middle",
              }}
            >
              <PublicIcon sx={{ fontSize: { xs: 18, md: 28 } }} />
            </Box>
          </Typography>
          </Reveal>

          <Reveal delay={120}>
          <Typography
            sx={{
              fontFamily: "Poppins, sans-serif",
              fontSize: { xs: "1rem", sm: "1.25rem", md: "24px" },
              fontWeight: 500,
              lineHeight: { xs: 1.4, md: "29.8px" },
              letterSpacing: { xs: "-0.01em", md: "-0.34px" },
              color: ProductColor.INK_MUTED,
              maxWidth: 1050,
              mb: 4,
            }}
          >
            elevatr discovers live roles, tailors your resume and cover letter for every single
            <Box component="br" sx={{ display: { xs: "none", md: "inline" } }} />{" "}
            one, and pre-fills the application.{" "}
            <Box component="span" sx={{ color: ProductColor.INK, fontWeight: 600 }}>
              All you do is review and hit approve.
            </Box>
          </Typography>
          </Reveal>

          {/* Social Proof */}
          <Reveal delay={240}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <AvatarGroup
              max={5}
              sx={{
                "& .MuiAvatar-root": {
                  width: 40,
                  height: 40,
                  border: "none",
                  ml: -1.5,
                  filter: "grayscale(100%)",
                  "&:first-of-type": { ml: 0 },
                },
              }}
            >
              {[11, 12, 13, 14, 15].map((imgId) => (
                <Avatar
                  key={imgId}
                  src={`https://i.pravatar.cc/100?img=${imgId}`}
                  alt="Elevatr user"
                />
              ))}
            </AvatarGroup>

            <Typography sx={{ fontSize: "0.85rem", fontWeight: 700, color: ProductColor.INK }}>
              4.9
            </Typography>

            <Box sx={{ display: "flex", flexDirection: "column", lineHeight: 1.2 }}>
              <Typography
                sx={{
                  fontSize: "0.78rem",
                  letterSpacing: "0.08em",
                  color: ProductColor.INK,
                  lineHeight: 1.2,
                }}
              >
                ★★★★★
              </Typography>
              <Typography
                sx={{
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  color: ProductColor.INK_LIGHT,
                }}
              >
                5,833+
              </Typography>
            </Box>
          </Box>
          </Reveal>
        </Box>
      </Container>

      {/* Decorative fly_icon on right */}
      <Box
        sx={{
          position: "absolute",
          right: { xs: -40, md: -20 },
          bottom: { xs: -30, md: -40 },
          width: { xs: 260, sm: 380, md: 480 },
          height: { xs: 260, sm: 380, md: 480 },
          zIndex: 1,
          pointerEvents: "none",
          "@keyframes floatSlow": {
            "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
            "50%": { transform: "translateY(-12px) rotate(2deg)" },
          },
          animation: "floatSlow 6s ease-in-out infinite",
        }}
      >
        <Image
          src="/products/fly_icon.png"
          alt=""
          fill
          style={{ objectFit: "contain" }}
        />
      </Box>
    </Box>
  );
};

export default ProductHeroSection;
