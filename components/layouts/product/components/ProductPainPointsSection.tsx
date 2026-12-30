"use client";

import React from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { ProductColor } from "@/utils/enum";
import Reveal from "./Reveal";

interface PainPointCard {
  id: string;
  question: string;
  description?: string;
  descriptionTop?: boolean;
  purpleItalic?: string;
  cursive?: string;
  cta?: string;
}

const PAIN_POINTS: PainPointCard[] = [
  {
    id: "ghost-jobs",
    question:
      "Ever spent 45 minutes applying to a job, only to realize it closed two weeks ago?",
    description:
      "Job boards are full of dead links and reposted roles. Elevatr pulls openings straight from company career pages, checks if they're actually live, and only shows you jobs that genuinely fit.",
  },
  {
    id: "fake-numbers",
    descriptionTop: true,
    description:
      "Most AI tools make things up. Elevatr only uses facts from your verified profile. It shows you every single line it changed and lets you accept or reject each edit before anything is saved.",
    question:
      "Scared an AI will put fake numbers on your resume that you can't explain in an interview?",
    purpleItalic: "We even Covered that",
  },
  {
    id: "repetitive-forms",
    question:
      "Why are you typing your college, city, and work history into the same form for the 30th time?",
    cursive: "ugh! do it better way",
    cta: "JOIN WAITLIST",
  },
  {
    id: "messy-spreadsheets",
    descriptionTop: true,
    description:
      "Stop managing your career on messy spreadsheets. Every application automatically saves the exact resume used, the job description, and any replies from the recruiter.",
    question: "Applied to 40 places and forgot which resume you sent to whom?",
    purpleItalic: "Before elevatr this was problematic",
  },
];

const ProductPainPointsSection = () => {
  return (
    <Box
      component="section"
      sx={{
        bgcolor: "#FFFFFF",
        py: { xs: 6, md: 10 },
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={3}>
          {PAIN_POINTS.map((card, idx) => (
            <Grid key={card.id} size={{ xs: 12, md: 6 }}>
              <Reveal delay={idx * 90}>
              <Box
                sx={{
                  height: "100%",
                  p: { xs: 3, md: 4.5 },
                  borderRadius: "20px",
                  border: "1px solid #E4E4E7",
                  bgcolor: "#FFFFFF",
                  boxShadow: "0 8px 30px rgba(0, 0, 0, 0.03)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 2.5,
                  transition: "transform 0.25s ease, box-shadow 0.25s ease",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 16px 40px rgba(124, 93, 250, 0.08)",
                  },
                }}
              >
                {card.descriptionTop && card.description && (
                  <Typography
                    sx={{
                      fontSize: "0.9rem",
                      color: ProductColor.INK_MUTED,
                      lineHeight: 1.6,
                    }}
                  >
                    {card.description}
                  </Typography>
                )}

                <Box>
                  <Typography
                    sx={{
                      fontFamily: "Poppins, sans-serif",
                      fontSize: { xs: "1.25rem", md: "1.5rem" },
                      fontWeight: 600,
                      color: ProductColor.INK,
                      lineHeight: 1.3,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {card.question}
                  </Typography>

                  {card.purpleItalic && (
                    <Typography
                      sx={{
                        fontFamily: "Poppins, sans-serif",
                        fontSize: { xs: "1.1rem", md: "1.3rem" },
                        fontWeight: 700,
                        fontStyle: "italic",
                        color: ProductColor.PURPLE,
                        mt: 1,
                      }}
                    >
                      {card.purpleItalic}
                    </Typography>
                  )}

                  {card.cursive && (
                    <Typography
                      sx={{
                        fontFamily: '"Cochocib Script Free", var(--font-vegan-days), cursive',
                        fontSize: { xs: "2rem", md: "2.75rem" },
                        color: ProductColor.PURPLE,
                        lineHeight: 1.15,
                        mt: 1,
                      }}
                    >
                      {card.cursive}
                    </Typography>
                  )}
                </Box>

                {!card.descriptionTop && card.description && (
                  <Typography
                    sx={{
                      fontSize: "0.9rem",
                      color: ProductColor.INK_MUTED,
                      lineHeight: 1.6,
                    }}
                  >
                    {card.description}
                  </Typography>
                )}

                {card.cta && (
                  <Box>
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
                        px: 3,
                        py: 1,
                        fontSize: "0.75rem",
                        fontWeight: 700,
                        letterSpacing: "0.04em",
                        textTransform: "uppercase",
                        "&:hover": { bgcolor: "#6A4BE8" },
                      }}
                    >
                      {card.cta}
                    </Button>
                  </Box>
                )}
              </Box>
              </Reveal>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default ProductPainPointsSection;
