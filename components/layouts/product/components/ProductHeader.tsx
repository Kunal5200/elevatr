"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuDrawer from "@/components/widgets/MenuDrawer";
import { ProductColor } from "@/utils/enum";

interface ProductHeaderProps {
  variant?: "light" | "dark";
}

const ProductHeader = ({ variant = "light" }: ProductHeaderProps) => {
  const [open, setOpen] = useState(false);
  const isDark = variant === "dark";

  const playMenuAudio = () => {
    const audio = new Audio("/audio.mp3");
    audio.play().catch(() => {});
  };

  const handleOpenMenu = () => {
    playMenuAudio();
    setOpen(true);
  };

  const handleCloseMenu = () => {
    playMenuAudio();
    setOpen(false);
  };

  return (
    <>
      <Box
        component="header"
        sx={{
          width: "100%",
          bgcolor: isDark ? "transparent" : "#FFFFFF",
          position: isDark ? "fixed" : "relative",
          top: 0,
          left: 0,
          zIndex: 1200,
          py: 2.5,
        }}
      >
        <Container
          maxWidth="lg"
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Left: Brand Logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center" }}>
            <Image
              src="/Logo.png"
              alt="elevatr"
              width={110}
              height={28}
              style={{
                objectFit: "contain",
                height: "auto",
                filter: isDark ? "brightness(0) invert(1)" : "brightness(0)",
              }}
              priority
            />
          </Link>

          {/* Right: Pill Container with CTA + Menu */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              p: "5px",
              borderRadius: "999px",
              border: "1px solid #F1F1F4",
              bgcolor: "#FFFFFF",
              boxShadow: "0 2px 10px rgba(0, 0, 0, 0.03)",
            }}
          >
            <Button
              component="a"
              href="https://waitlist.elevatr.in/"
              target="_blank"
              rel="noopener noreferrer"
              variant="contained"
              disableElevation
              sx={{
                bgcolor: ProductColor.PURPLE,
                color: "#FFFFFF",
                borderRadius: "999px",
                px: 2.5,
                py: 0.9,
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                "&:hover": {
                  bgcolor: "#6A4BE8",
                },
              }}
            >
              JOIN WAITLIST
            </Button>

            <IconButton
              aria-label="Open menu"
              onClick={handleOpenMenu}
              sx={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                border: "1px solid #E4E4E7",
                color: ProductColor.INK,
                display: "flex",
                flexDirection: "column",
                gap: "4px",
                "&:hover": {
                  bgcolor: "#FAFAFA",
                },
              }}
            >
              <Box sx={{ width: 14, height: "1.5px", bgcolor: ProductColor.INK, borderRadius: 1 }} />
              <Box sx={{ width: 14, height: "1.5px", bgcolor: ProductColor.INK, borderRadius: 1 }} />
            </IconButton>
          </Box>
        </Container>
      </Box>

      <MenuDrawer open={open} onClose={handleCloseMenu} />
    </>
  );
};

export default ProductHeader;
