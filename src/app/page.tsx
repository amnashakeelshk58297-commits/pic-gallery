"use client";

import ImageCard from "@/components/ImageCard";

const images = ["/img1.jpg", "/img2.jpg", "/img3.jpg"];

export default function Home() {
  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>🖼️ Image Gallery</h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        {images.map((img, i) => (
          <ImageCard key={i} src={img} />
        ))}
      </div>
    </div>
  );
}