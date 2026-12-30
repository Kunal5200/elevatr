"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { ProductColor } from "@/utils/enum";

const NAV_LINKS = [
  { label: "HOME", href: "/" },
  { label: "EXPLORE", href: "/product" },
  { label: "CONTACT", href: "/contact" },
];

const SOCIAL_LINKS = ["Instagram", "Facebook", "Linkedin", "X.com"];
const STAIR_ROWS = [0, 1, 2, 3, 4];

interface MenuDrawerProps {
  open: boolean;
  onClose: () => void;
}

const MenuDrawer = ({ open, onClose }: MenuDrawerProps) => {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [animateIn, setAnimateIn] = useState(false);
  const [durationMs, setDurationMs] = useState(550);

  useEffect(() => {
    const audio = new Audio("/audio.mp3");
    const onMeta = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDurationMs(Math.round(audio.duration * 1000));
      }
    };
    audio.addEventListener("loadedmetadata", onMeta);
    return () => audio.removeEventListener("loadedmetadata", onMeta);
  }, []);

  useEffect(() => {
    if (open) {
      setMounted(true);
      const id = requestAnimationFrame(() => {
        requestAnimationFrame(() => setAnimateIn(true));
      });
      return () => cancelAnimationFrame(id);
    } else {
      setAnimateIn(false);
      const timer = setTimeout(() => setMounted(false), durationMs);
      return () => clearTimeout(timer);
    }
  }, [open, durationMs]);

  const staggerMs = Math.round((durationMs * 0.35) / STAIR_ROWS.length);
  const rowDurationMs = Math.max(180, durationMs - staggerMs * (STAIR_ROWS.length - 1));
  const contentDelayMs = staggerMs * (STAIR_ROWS.length - 1);

  if (!mounted) return null;

  return (
    <Box
      role="dialog"
      aria-modal="true"
      sx={{
        position: "fixed",
        inset: 0,
        zIndex: 1400,
        overflow: "hidden",
        pointerEvents: open ? "auto" : "none",
      }}
    >
      {/* 5 staggered horizontal staircase strips */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          pointerEvents: "none",
        }}
      >
        {STAIR_ROWS.map((row) => (
          <Box
            key={row}
            sx={{
              flex: 1,
              width: "100%",
              bgcolor: ProductColor.PURPLE,
              transform: animateIn ? "translateX(0%)" : "translateX(100%)",
              transition: `transform ${rowDurationMs}ms cubic-bezier(0.77, 0, 0.175, 1) ${row * staggerMs}ms`,
            }}
          />
        ))}
      </Box>

      {/* Menu Content */}
      <Container
        maxWidth="xl"
        sx={{
          position: "relative",
          zIndex: 2,
          height: "100%",
          py: 2.5,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          color: "#FFFFFF",
          opacity: animateIn ? 1 : 0,
          transform: animateIn ? "translateX(0%)" : "translateX(100%)",
          transition: animateIn
            ? `transform ${rowDurationMs}ms cubic-bezier(0.77, 0, 0.175, 1) ${contentDelayMs}ms, opacity 0.2s ease ${contentDelayMs}ms`
            : "transform 0.25s ease 0ms, opacity 0.15s ease 0ms",
        }}
      >
        {/* Top Bar */}
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Link href="/" onClick={onClose} style={{ display: "flex", alignItems: "center" }}>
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
              component="a"
              href="https://waitlist.elevatr.in/"
              target="_blank"
              rel="noopener noreferrer"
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
              onClick={onClose}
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
                  onClick={onClose}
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

        {/* Bottom Copyright */}
        <Typography sx={{ fontSize: "0.85rem", color: "#FFFFFF", opacity: 0.9 }}>
          © 2026 elevatr.in
        </Typography>
      </Container>
    </Box>
  );
};

export default MenuDrawer;
