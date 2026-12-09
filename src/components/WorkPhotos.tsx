import Image from "next/image";

const photos = [
  {
    src: "/images/hero-storage-rack-v2.webp",
    alt: "突っ張り収納棚の作業事例",
    objectPosition: "50% 30%",
  },
  {
    src: "/images/hero-kitchen-cabinet-v2.webp",
    alt: "キッチン収納の作業事例",
    objectPosition: "50% 40%",
  },
  {
    src: "/images/hero-bed.webp",
    alt: "ベッド組み立ての作業事例",
    objectPosition: "50% 45%",
  },
];

export default function WorkPhotos() {
  return (
    <section aria-label="作業事例写真">
      <div className="work-photo-grid">
        {photos.map((photo, index) => (
          <div
            key={photo.src}
            style={{
              position: "relative",
              aspectRatio: "4/3",
              overflow: "hidden",
            }}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              style={{
                objectFit: "cover",
                objectPosition: photo.objectPosition,
              }}
              priority={index === 0}
              loading={index === 0 ? undefined : "lazy"}
            />
          </div>
        ))}
      </div>

      <style>{`
        .work-photo-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 4px;
        }

        @media (max-width: 768px) {
          .work-photo-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
