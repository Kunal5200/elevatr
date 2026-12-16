"use client";

import React, { useState } from "react";
import Image from "next/image";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import ProductHeader from "@/components/layouts/product/components/ProductHeader";
import ProductFooter from "@/components/layouts/product/components/ProductFooter";
import { ProductColor } from "@/utils/enum";

const ContactLayout = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <Box
      component="main"
      sx={{
        width: "100%",
        minHeight: "100vh",
        bgcolor: "#FFFFFF",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        backgroundImage: `
          radial-gradient(circle at 92% 90%, rgba(124, 93, 250, 0.28) 0%, rgba(124, 93, 250, 0.08) 32%, transparent 62%),
          radial-gradient(rgba(124, 93, 250, 0.14) 1px, transparent 1px)
        `,
        backgroundSize: "100% 100%, 24px 24px",
      }}
    >
      <ProductHeader />

      <Container
        maxWidth="lg"
        sx={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          py: { xs: 6, md: 10 },
        }}
      >
        <Grid container spacing={{ xs: 6, md: 8 }} sx={{ alignItems: "center", width: "100%" }}>
          {/* Left: Form */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography
              component="h1"
              sx={{
                fontFamily: "Poppins, sans-serif",
                fontSize: { xs: "2.75rem", sm: "3.5rem", md: "4.25rem" },
                fontWeight: 700,
                letterSpacing: "-0.03em",
                color: ProductColor.PURPLE,
                mb: 4,
              }}
            >
              Let&apos;s Talk
            </Typography>

            <Box
              component="form"
              onSubmit={handleSubmit}
              sx={{ display: "flex", flexDirection: "column", gap: 3, maxWidth: 480 }}
            >
              <Box
                component="input"
                type="text"
                placeholder="your name"
                value={name}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setName(e.target.value);
                  setSubmitted(false);
                }}
                required
                sx={{
                  width: "100%",
                  border: "none",
                  outline: "none",
                  bgcolor: "transparent",
                  fontFamily: "Poppins, sans-serif",
                  fontSize: { xs: "1.6rem", md: "2.1rem" },
                  fontWeight: 400,
                  color: ProductColor.INK,
                  caretColor: ProductColor.PURPLE,
                  borderLeft: `2px solid ${ProductColor.PURPLE}`,
                  pl: 1.5,
                  "&::placeholder": {
                    color: "#B4B4BC",
                  },
                }}
              />

              <Box
                component="input"
                type="email"
                placeholder="email address"
                value={email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setEmail(e.target.value);
                  setSubmitted(false);
                }}
                required
                sx={{
                  width: "100%",
                  border: "none",
                  outline: "none",
                  bgcolor: "transparent",
                  fontFamily: "Poppins, sans-serif",
                  fontSize: { xs: "1.6rem", md: "2.1rem" },
                  fontWeight: 400,
                  color: ProductColor.INK,
                  caretColor: ProductColor.PURPLE,
                  pl: 1.5,
                  "&::placeholder": {
                    color: "#B4B4BC",
                  },
                }}
              />

              <Box
                component="textarea"
                rows={2}
                placeholder="How can we help? (optional)"
                value={message}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
                  setMessage(e.target.value);
                  setSubmitted(false);
                }}
                sx={{
                  width: "100%",
                  border: "none",
                  outline: "none",
                  resize: "none",
                  bgcolor: "transparent",
                  fontFamily: "Poppins, sans-serif",
                  fontSize: { xs: "1.15rem", md: "1.35rem" },
                  fontWeight: 400,
                  color: ProductColor.INK,
                  caretColor: ProductColor.PURPLE,
                  pl: 1.5,
                  "&::placeholder": {
                    color: "#B4B4BC",
                  },
                }}
              />

              <Box sx={{ pt: 1, pl: 1.5, display: "flex", alignItems: "center", gap: 2 }}>
                <Button
                  type="submit"
                  variant="contained"
                  disableElevation
                  sx={{
                    bgcolor: ProductColor.PURPLE,
                    color: "#FFFFFF",
                    borderRadius: "999px",
                    px: 3.5,
                    py: 1,
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                    "&:hover": { bgcolor: "#6A4BE8" },
                  }}
                >
                  SEND
                </Button>

                {submitted && (
                  <Typography sx={{ fontSize: "0.9rem", fontWeight: 600, color: ProductColor.PURPLE }}>
                    Thanks! We&apos;ll be in touch soon.
                  </Typography>
                )}
              </Box>
            </Box>
          </Grid>

          {/* Right: Tagline + Founder Card */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: { xs: "flex-start", md: "flex-end" },
                gap: 6,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <Typography sx={{ fontSize: "2rem", lineHeight: 1 }}>❤️</Typography>
                <Typography
                  sx={{
                    fontFamily: "Poppins, sans-serif",
                    fontSize: { xs: "1rem", md: "1.15rem" },
                    fontWeight: 700,
                    color: ProductColor.PURPLE,
                    lineHeight: 1.25,
                  }}
                >
                  Made with Efforts,
                  <br />
                  so can value yours
                </Typography>
              </Box>

              <Box
                sx={{
                  width: "100%",
                  maxWidth: 460,
                  bgcolor: "#FFFFFF",
                  borderRadius: "20px",
                  p: { xs: 3, md: 4 },
                  boxShadow: "0 20px 50px rgba(24, 24, 27, 0.08)",
                  border: "1px solid rgba(228, 228, 231, 0.7)",
                }}
              >
                <Box sx={{ mb: 2.5 }}>
                  <Image
                    src="/Logo.png"
                    alt="elevatr"
                    width={96}
                    height={24}
                    style={{ objectFit: "contain", height: "auto" }}
                  />
                </Box>

                <Typography
                  sx={{
                    fontSize: "0.88rem",
                    color: ProductColor.INK_MUTED,
                    lineHeight: 1.65,
                    mb: 3,
                  }}
                >
                  Talented people spend hours copy-pasting the same details into endless forms,
                  only to get ghosted while AI spam tools ruin resumes with fake claims. We wanted
                  a calmer way: AI handles the busywork, and you stay in complete control.
                </Typography>

                <Typography
                  sx={{
                    fontFamily: '"Cochocib Script Free", var(--font-vegan-days), cursive',
                    fontSize: "2.1rem",
                    color: ProductColor.INK,
                    lineHeight: 1.1,
                    mb: 0.75,
                  }}
                >
                  The change makers
                </Typography>

                <Typography
                  sx={{
                    fontSize: "0.85rem",
                    fontWeight: 700,
                    color: ProductColor.INK_MUTED,
                  }}
                >
                  Founders of elevatr
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>

      <ProductFooter />
    </Box>
  );
};

export default ContactLayout;
