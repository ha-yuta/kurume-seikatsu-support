import Image from "next/image";
import { GAIJYU_ZERO_URL, LINE_URL } from "@/lib/constants";
import AnimatedSection from "./AnimatedSection";
import styles from "./PestControlReferral.module.css";

export default function PestControlReferral() {
  return (
    <section id="pest-control" className={styles.section}>
      <AnimatedSection style={{ maxWidth: "1000px", margin: "0 auto" }}>
        <div className={styles.heading}>
          <p className={styles.kicker}>PEST CONTROL PARTNER</p>
          <h2>害獣・害虫のお困りごとも<br className={styles.mobileBreak} />ご相談ください</h2>
          <p>
            天井裏の物音、フンや悪臭、建物への侵入など、気になる症状がある場合は、
            くるめ生活サポートが相談窓口となり、提携する専門業者をご案内します。
          </p>
        </div>

        <div className={styles.photo}>
          <Image
            src="/images/pest-control-consultation.webp"
            alt="ネズミ・ハクビシン・コウモリなどの害獣イメージ"
            width={1600}
            height={900}
            sizes="(max-width: 768px) 100vw, 1000px"
          />
          <div className={styles.photoCaption}>
            ネズミ・ハクビシン・アライグマ・イタチ・テン・コウモリなど
          </div>
        </div>

        <div className={styles.freeBox}>
          <p className={styles.freeLead}>まずは被害状況の確認から</p>
          <h3>
            <span>現地調査・お見積り</span>
            <strong>無料</strong>
          </h3>
          <p>
            天井裏の物音やフン、悪臭など、気になることがあればお気軽にご相談ください。
          </p>
          <small>
            ※無料となるのは、提携専門業者「がいじゅうZERO」による対応エリア内の現地調査・お見積りです。
            駆除・清掃・消毒・修繕等の作業は有料です。地域・建物状況等により対応可否があるため、事前に確認いたします。
          </small>
        </div>

        <div className={styles.partnerCard}>
          <div>
            <p className={styles.partnerLabel}>提携専門業者</p>
            <h3>がいじゅうZERO</h3>
            <p className={styles.operator}>運営：株式会社ABYSTEP（アビーステップ）</p>
          </div>
          <ul>
            <li>害獣・害虫の調査、駆除、再発防止対策</li>
            <li>消臭・消毒、侵入口対策、被害箇所の修繕に対応</li>
            <li><strong>現地調査・お見積り無料</strong></li>
            <li>関東・東海・九州エリアに対応（地域により要確認）</li>
          </ul>
          <p className={styles.official}>
            サービス情報：
            <a href={GAIJYU_ZERO_URL} target="_blank" rel="noopener noreferrer">
              がいじゅうZERO公式サイト
            </a>
          </p>
        </div>

        <div className={styles.contact}>
          <p>
            ご相談の受付は、くるめ生活サポートが承ります。
            被害の状況・建物の所在地・気になる場所をLINEでお知らせください。
          </p>
          <a href={LINE_URL} target="_blank" rel="noopener noreferrer">
            LINEで無料調査を相談する
          </a>
          <small>
            実際の現地調査・お見積り・駆除等の作業は、提携専門業者が対応します。
          </small>
        </div>
      </AnimatedSection>
    </section>
  );
}
