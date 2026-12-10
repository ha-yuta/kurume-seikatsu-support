"use client";

import { colors, PHONE_NUMBER, BUSINESS_HOURS, INSTAGRAM_URL, FACEBOOK_URL } from "@/lib/constants";

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#111D0E",
        padding: "0",
        textAlign: "center",
        color: colors.white,
      }}
    >
      {/* 上部の装飾ライン */}
      <div
        style={{
          height: "1px",
          background: "linear-gradient(to right, transparent, rgba(196, 169, 98, 0.4), transparent)",
        }}
      />

      <div style={{ padding: "72px 24px 48px", maxWidth: "600px", margin: "0 auto" }}>
        <h3
          style={{
            fontSize: "18px",
            fontWeight: 500,
            marginBottom: "24px",
            fontFamily: "var(--font-shippori), serif",
            letterSpacing: "3px",
          }}
        >
          くるめ生活サポート
        </h3>
        <p style={{ fontSize: "15px", opacity: 0.6, marginBottom: "12px", lineHeight: 1.8, letterSpacing: "1px" }}>
          東京都 東久留米市・小平市・西東京市エリアの<br />便利屋サービス
        </p>
        <p style={{ fontSize: "15px", opacity: 0.6, marginBottom: "32px", letterSpacing: "1px" }}>
          電話: {PHONE_NUMBER} ／ 電話受付: {BUSINESS_HOURS}
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "40px",
            marginBottom: "32px",
            flexWrap: "wrap",
          }}
        >
          {[
            { label: "サービス", href: "#services" },
            { label: "料金", href: "#pricing" },
            { label: "流れ", href: "#process" },
            { label: "質問", href: "#faq" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              style={{
                color: "rgba(255,255,255,0.5)",
                textDecoration: "none",
                fontSize: "14px",
                letterSpacing: "1px",
                transition: "color 0.3s",
              }}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div style={{ marginBottom: "36px" }}>
          <p
            style={{
              fontSize: "13px",
              color: "rgba(255,255,255,0.5)",
              letterSpacing: "2px",
              marginBottom: "16px",
            }}
          >
            公式SNS
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap" }}>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="くるめ生活サポートのInstagram"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "9px",
                padding: "11px 18px",
                border: "1px solid rgba(255,255,255,0.25)",
                borderRadius: "999px",
                color: colors.white,
                textDecoration: "none",
                fontSize: "14px",
              }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ width: "19px", height: "19px" }} aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
              Instagram
            </a>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="くるめ生活サポートのFacebook"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "9px",
                padding: "11px 18px",
                border: "1px solid rgba(255,255,255,0.25)",
                borderRadius: "999px",
                color: colors.white,
                textDecoration: "none",
                fontSize: "14px",
              }}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: "19px", height: "19px" }} aria-hidden="true">
                <path d="M13.5 22v-8h2.8l.4-3.2h-3.2V8.7c0-.9.3-1.6 1.6-1.6h1.8V4.2c-.3 0-1.4-.2-2.6-.2-2.6 0-4.4 1.6-4.4 4.5v2.3H7V14h2.9v8h3.6z" />
              </svg>
              Facebook
            </a>
          </div>
        </div>

        {/* 個人情報の取り扱い */}
        <p
          style={{
            fontSize: "13px",
            opacity: 0.4,
            lineHeight: 1.8,
            marginBottom: "32px",
            padding: "0 16px",
          }}
        >
          個人情報の取り扱い：ご相談・作業対応に必要な範囲で個人情報を取り扱い、目的外での使用はいたしません。
        </p>

        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.08)",
            paddingTop: "32px",
          }}
        >
          <p style={{ fontSize: "14px", opacity: 0.4, letterSpacing: "0.5px" }}>
            &copy; {new Date().getFullYear()} くるめ生活サポート
          </p>
        </div>
      </div>
    </footer>
  );
}
