import Link from "next/link";
import { colors } from "@/lib/constants";

const audiences = [
  {
    title: "一般のお客様へ",
    paragraphs: [
      "家具の組み立て・家具移動・片付け・清掃・小修繕など、日常生活のさまざまなお困りごとに対応します。",
      "ちょっとした作業から、複数の作業をまとめたご依頼まで、お気軽にご相談ください。",
    ],
    href: "#services",
    button: "一般向けサービスを見る →",
    background: "#fffdf9",
    border: "#e9dfcf",
    buttonColor: colors.amber,
  },
  {
    title: "不動産オーナー・管理会社様へ",
    paragraphs: [
      "管理物件の現地確認・写真報告・小修繕・共用部清掃・入退去に伴う軽作業など、現場の「手が足りない」にお応えします。",
      "単発のご相談から継続的なご依頼まで承ります。",
    ],
    href: "/property-support",
    button: "不動産向けサービスを見る →",
    background: "#e9f0e7",
    border: "#cdddc9",
    buttonColor: "#2e603c",
  },
  {
    title: "ケアマネジャー・介護福祉関係者様へ",
    paragraphs: [
      "介護保険外の「ちょっと困った」もご相談ください。",
      "電球交換・片付け・家具移動・草取りなど、介護保険のサービスでは対応しにくい暮らしの軽作業をお手伝いします。",
      "ご利用者様やご家族のお困りごとについて、お気軽にご相談ください。",
    ],
    href: "#services",
    button: "介護保険外サービスを見る →",
    background: "#f6efe2",
    border: "#e4d5bd",
    buttonColor: "#8b6a32",
  },
];

export default function AudienceServices() {
  return (
    <section
      id="audience-services"
      style={{
        backgroundColor: colors.white,
        padding: "88px 24px",
      }}
    >
      <div style={{ maxWidth: "1120px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "42px" }}>
          <p
            style={{
              margin: "0 0 10px",
              color: "#8b7957",
              fontSize: "13px",
              fontWeight: 700,
              letterSpacing: "0.18em",
            }}
          >
            SERVICE GUIDE
          </p>
          <h2
            style={{
              margin: 0,
              color: colors.darkGreen,
              fontFamily: "var(--font-shippori), serif",
              fontSize: "clamp(26px, 3.5vw, 34px)",
              fontWeight: 500,
              letterSpacing: "1px",
              lineHeight: 1.5,
            }}
          >
            お客様別サービスのご案内
          </h2>
        </div>

        <div className="audience-grid">
          {audiences.map((audience) => (
            <article
              key={audience.title}
              style={{
                display: "flex",
                flexDirection: "column",
                minHeight: "100%",
                padding: "34px 28px 30px",
                backgroundColor: audience.background,
                border: `1px solid ${audience.border}`,
                borderRadius: "12px",
                boxShadow: "0 4px 18px rgba(38, 71, 46, 0.06)",
              }}
            >
              <h3
                style={{
                  margin: "0 0 20px",
                  color: colors.darkGreen,
                  fontFamily: "var(--font-shippori), serif",
                  fontSize: "21px",
                  fontWeight: 600,
                  lineHeight: 1.6,
                }}
              >
                {audience.title}
              </h3>

              <div style={{ flex: 1 }}>
                {audience.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    style={{
                      margin: "0 0 12px",
                      color: colors.text,
                      fontSize: "16px",
                      lineHeight: 1.9,
                      letterSpacing: "0.2px",
                    }}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <Link
                href={audience.href}
                style={{
                  display: "block",
                  marginTop: "18px",
                  padding: "14px 16px",
                  backgroundColor: audience.buttonColor,
                  color: colors.white,
                  borderRadius: "8px",
                  textAlign: "center",
                  textDecoration: "none",
                  fontSize: "16px",
                  fontWeight: 700,
                  lineHeight: 1.5,
                }}
              >
                {audience.button}
              </Link>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .audience-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
          align-items: stretch;
        }

        @media (max-width: 860px) {
          .audience-grid {
            grid-template-columns: 1fr;
            gap: 18px;
          }
        }

        @media (max-width: 560px) {
          #audience-services {
            padding: 64px 18px !important;
          }

          .audience-grid article {
            padding: 28px 22px 24px !important;
          }
        }
      `}</style>
    </section>
  );
}
