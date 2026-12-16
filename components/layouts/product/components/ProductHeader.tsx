"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Drawer from "@mui/material/Drawer";
import Typography from "@mui/material/Typography";
import { ProductColor } from "@/utils/enum";
import logo from '@/public/logo_black.png'
const NAV_LINKS = [
  { label: "HOME", href: "/" },
  { label: "EXPLORE", href: "/product" },
  { label: "CONTACT", href: "/contact" },
];

const SOCIAL_LINKS = ["Instagram", "Facebook", "Linkedin", "X.com"];

const ProductHeader = () => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <Box
        component="header"
        sx={{
          width: "100%",
          bgcolor: "#FFFFFF",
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
              src={logo}
              alt="elevatr"
              width={110}
              height={28}
              style={{ objectFit: "contain", height: "auto" }}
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
              onClick={() => setOpen(true)}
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

      {/* Right-Side Fullscreen Drawer Menu */}
      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: "100vw",
              maxWidth: "100vw",
              height: "100vh",
              bgcolor: ProductColor.PURPLE,
              color: "#FFFFFF",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              py: 2.5,
            },
          },
        }}
      >
        <Container
          maxWidth="xl"
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Drawer Top Bar */}
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <Link
              href="/"
              onClick={() => setOpen(false)}
              style={{ display: "flex", alignItems: "center" }}
            >
              <Image
                src="/Logo.png"
                alt="elevatr"
                width={110}
                height={28}
                style={{
                  objectFit: "contain",
                  height: "auto",
                  filter: "brightness(0) invert(1)",
                }}
              />
            </Link>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                p: "5px",
                borderRadius: "999px",
                bgcolor: "#FFFFFF",
              }}
            >
              <Button
                variant="contained"
                disableElevation
                sx={{
                  bgcolor: "#F4F4F5",
                  color: ProductColor.INK,
                  borderRadius: "999px",
                  px: 2.5,
                  py: 0.9,
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  "&:hover": { bgcolor: "#E4E4E7" },
                }}
              >
                JOIN WAITLIST
              </Button>

              <IconButton
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  border: "1px solid #E4E4E7",
                  "&:hover": { bgcolor: "#FAFAFA" },
                }}
              >
                <Box sx={{ width: 14, height: "1.5px", bgcolor: ProductColor.INK, borderRadius: 1 }} />
              </IconButton>
            </Box>
          </Box>

          {/* Right Cursive Tagline */}
          <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
            <Typography
              sx={{
                fontFamily: '"Cochocib Script Free", var(--font-vegan-days), cursive',
                fontSize: { xs: "2.2rem", md: "3.5rem" },
                color: "#FFFFFF",
                lineHeight: 1.1,
              }}
            >
              Glad you clicked.
            </Typography>
          </Box>

          {/* Center Navigation + Social Links */}
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: { xs: "flex-start", md: "flex-end" },
              justifyContent: "space-between",
              gap: 4,
              my: "auto",
            }}
          >
            <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
              {NAV_LINKS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    style={{ textDecoration: "none" }}
                  >
                    <Typography
                      sx={{
                        fontFamily: "Poppins, sans-serif",
                        fontSize: { xs: "3rem", sm: "4.5rem", md: "5.5rem" },
                        fontWeight: 800,
                        lineHeight: 1.05,
                        letterSpacing: "-0.02em",
                        color: isActive ? "#000000" : "#FFFFFF",
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                        transition: "opacity 0.2s ease",
                        "&:hover": { opacity: 0.8 },
                      }}
                    >
                      {isActive && (
                        <Box
                          component="span"
                          sx={{
                            width: { xs: 14, md: 20 },
                            height: { xs: 14, md: 20 },
                            borderRadius: "50%",
                            bgcolor: "#000000",
                            display: "inline-block",
                          }}
                        />
                      )}
                      {item.label}
                    </Typography>
                  </Link>
                );
              })}
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: { xs: "flex-start", md: "flex-end" },
                gap: 1.2,
              }}
            >
              {SOCIAL_LINKS.map((social) => (
                <Typography
                  key={social}
                  sx={{
                    fontSize: "0.95rem",
                    fontWeight: 500,
                    color: "#FFFFFF",
                    cursor: "pointer",
                    "&:hover": { textDecoration: "underline" },
                  }}
                >
                  {social}
                </Typography>
              ))}
            </Box>
          </Box>

          {/* Drawer Bottom Copyright */}
          <Typography sx={{ fontSize: "0.85rem", color: "#FFFFFF", opacity: 0.9 }}>
            © {new Date().getFullYear()} elevatr.in
          </Typography>
        </Container>
      </Drawer>
    </>
  );
};

export default ProductHeader;
