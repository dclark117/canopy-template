"use client";

import React, { useRef, useState, useEffect } from "react";

export function SangakuCarousel() {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const geogebraBase = ["https://", "www.", "geogebra.org"].join("");
  const sangakuBase = ["https://", "sangaku-archive.com"].join("");
  const northwesternBase = ["https://", "iiif.dc.library", ".northwestern.edu"].join("");

  const slides = [
    {
      href: geogebraBase + "/m/vp4rbsjk#material/vjfa57rc",
      src: sangakuBase + "/iiif/3/1886_Chiba_Rakumanji_224.ptiff/3700,400,800,700/,200/0/default.jpg",
      alt: "Detail from Sangaku of Rakumanji Temple, Chiba, 1886",
      caption: "Detail of the inscribed circle theorem (Rakumanji Temple, 1886)",
    },
    {
      href: geogebraBase + "/m/vp4rbsjk#material/rnudk8bc",
      src: northwesternBase + "/iiif/3/afd09251-4e1e-4a79-a023-bebe05dceeb2/full/,200/0/default.jpg",
      alt: "Detail from Sangaku of Rakumanji Temple, Chiba, 1886",
      caption: "Detail of the inscribed circle theorem (Rakumanji Temple, 1886)",
    },
    {
      href: geogebraBase + "/m/vp4rbsjk#material/kupmnmxe",
      src: northwesternBase + "/iiif/3/3c3d146e-a3fb-408b-a681-e41a5ff6c784/full/,200/0/default.jpg",
      alt: "Detail from Sangaku of Rakumanji Temple, Chiba, 1886",
      caption: "Detail of the inscribed circle theorem (Rakumanji Temple, 1886)",
    },
    {
      href: geogebraBase + "/m/vp4rbsjk#material/wqtt9ewp",
      src: sangakuBase + "/iiif/3/saishishinsan-1_R0000020.ptiff/1700,950,1300,1000/,200/0/default.jpg",
      alt: "Detail from Sangaku of Rakumanji Temple, Chiba, 1886",
      caption: "Detail of the inscribed circle theorem (Rakumanji Temple, 1886)",
    },
    {
      href: geogebraBase + "/m/vp4rbsjk#material/fcbucdtz",
      src: sangakuBase + "/iiif/3/1828_Nagano_Kitamuki_965.ptiff/1000,300,2200,1800/,200/0/default.jpg",
      alt: "Detail from Sangaku of Rakumanji Temple, Chiba, 1886",
      caption: "Detail of the inscribed circle theorem (Rakumanji Temple, 1886)",
    },
  ];

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, []);

  const scrollByAmount = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction * (el.clientWidth * 0.75),
      behavior: "smooth",
    });
  };

  const arrowStyle = (side) => ({
    position: "absolute",
    top: "82px",
    [side]: "0.5rem",
    zIndex: 10,
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    border: "1px solid rgba(0, 0, 0, 0.15)",
    backgroundColor: "rgba(255, 255, 255, 0.94)",
    boxShadow: "0 2px 6px rgba(0, 0, 0, 0.18)",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "20px",
    lineHeight: 1,
    color: "#222",
  });

  return (
    <div style={{ position: "relative", marginTop: "2rem", marginBottom: "2rem" }}>
      {canScrollLeft && (
        <button
          type="button"
          onClick={() => scrollByAmount(-1)}
          aria-label="Scroll carousel left"
          style={arrowStyle("left")}
        >
          &#8249;
        </button>
      )}

      <div
        ref={scrollRef}
        onScroll={checkScroll}
        style={{
          display: "flex",
          alignItems: "flex-start",
          overflowX: "auto",
          gap: "1rem",
          paddingBottom: "0.75rem",
          scrollSnapType: "x mandatory",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {slides.map((slide, index) => (
          <figure
            key={index}
            style={{
              flexShrink: 0,
              scrollSnapAlign: "start",
              margin: 0,
              display: "table",
              width: "1px",
            }}
          >
            <a
              href={slide.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "block",
                textDecoration: "none",
                color: "inherit",
              }}
            >
              <img
                src={slide.src}
                alt={slide.alt}
                onLoad={checkScroll}
                style={{
                  height: "200px",
                  width: "auto",
                  maxWidth: "none",
                  display: "block",
                  borderRadius: "6px",
                }}
              />
              <figcaption
                style={{
                  marginTop: "0.5rem",
                  fontSize: "0.875rem",
                  lineHeight: "1.4",
                  color: "#444",
                }}
              >
                {slide.caption}
              </figcaption>
            </a>
          </figure>
        ))}
      </div>

      {canScrollRight && (
        <button
          type="button"
          onClick={() => scrollByAmount(1)}
          aria-label="Scroll carousel right"
          style={arrowStyle("right")}
        >
          &#8250;
        </button>
      )}
    </div>
  );
}
