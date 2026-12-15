"use client";

import React, { useEffect, useRef } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import { ProductColor } from "@/utils/enum";

const ProductFooter = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    const spacing = 18;
    let time = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = window.devicePixelRatio || 1;
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const width = parent.clientWidth;
      const height = parent.clientHeight;

      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);
      const centerX = width / 2;
      const centerY = height / 2;

      time += 0.015;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * spacing + spacing / 2;
          const y = r * spacing + spacing / 2;

          const dxCenter = (x - centerX) / (width * 0.32);
          const dyCenter = (y - centerY) / (height * 0.52);
          const distCenter = Math.sqrt(dxCenter * dxCenter + dyCenter * dyCenter);

          const wave =
            Math.sin(c * 0.45 + time) * Math.cos(r * 0.5 - time * 0.8) * 0.18 +
            Math.sin((c + r) * 0.3) * 0.12;

          let intensity = Math.max(0.06, 0.88 - distCenter * 0.68 + wave);

          if (mouseRef.current.active) {
            const dxMouse = x - mouseRef.current.x;
            const dyMouse = y - mouseRef.current.y;
            const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);
            if (distMouse < 160) {
              const boost = (1 - distMouse / 160) * 0.65;
              intensity = Math.min(1, intensity + boost);
            }
          }

          const radius = 2.6 + Math.min(1, intensity) * 2.4;
          const shade = Math.round(230 - Math.min(1, intensity) * 200);
          ctx.fillStyle = `rgb(${shade}, ${shade}, ${shade + 4})`;

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "#FAFAFA",
        borderTop: "1px solid #F1F1F4",
        pt: 2,
      }}
    >
      <Box
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          mouseRef.current = {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            active: true,
          };
        }}
        onMouseLeave={() => {
          mouseRef.current.active = false;
        }}
        sx={{
          width: "100%",
          height: { xs: 200, md: 280 },
          position: "relative",
          overflow: "hidden",
        }}
      >
        <canvas ref={canvasRef} />
      </Box>

      <Container
        maxWidth="xl"
        sx={{
          py: 3,
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          alignItems: "center",
          justifyContent: "space-between",
          gap: 1.5,
          borderTop: "1px solid #ECECEF",
        }}
      >
        <Typography sx={{ fontSize: "0.85rem", color: ProductColor.INK_LIGHT }}>
          © {new Date().getFullYear()} elevatr.in — All rights reserved.
        </Typography>
        <Box sx={{ display: "flex", gap: 3 }}>
          {["Privacy", "Terms", "Contact"].map((item) => (
            <Typography
              key={item}
              sx={{
                fontSize: "0.85rem",
                color: ProductColor.INK_MUTED,
                cursor: "pointer",
                "&:hover": { color: ProductColor.PURPLE },
              }}
            >
              {item}
            </Typography>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default ProductFooter;
