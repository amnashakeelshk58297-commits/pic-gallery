type Props = {
  src: string;
};

export default function ImageCard({ src }: Props) {
  return (
    <div style={{ margin: "10px" }}>
      <img
        src={src}
        alt="gallery"
        style={{ width: "200px", height: "150px", objectFit: "cover" }}
      />
    </div>
  );
}