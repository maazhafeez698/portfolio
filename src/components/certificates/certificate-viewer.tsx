"use client";
import Image from "next/image";
import { useRef, type CSSProperties, type KeyboardEvent } from "react";
import { labels } from "@/content/labels";
import type { Certificate } from "@/content/types";
import { ExtLink } from "@/components/ui/ext-link";
import { Modal, useModal } from "@/components/ui/modal";
import { useCertificateTilt } from "./use-certificate-tilt";
import styles from "./certificate-viewer.module.css";

type Props = {
  certificate: Certificate & { preview: NonNullable<Certificate["preview"]> };
};

const ARROW_STEPS: Record<string, [number, number]> = {
  ArrowLeft: [-0.18, 0],
  ArrowRight: [0.18, 0],
  ArrowUp: [0, -0.18],
  ArrowDown: [0, 0.18],
};

export function CertificateViewer({
  certificate: { id, title, preview, file },
}: Props) {
  const modal = useModal();
  const card = useRef<HTMLDivElement>(null);
  const nudge = useCertificateTilt(card, modal.ref);

  const onKeyDown = (e: KeyboardEvent) => {
    const step = ARROW_STEPS[e.key];
    if (!step) return;
    e.preventDefault();
    nudge(step[0], step[1]);
  };

  const titleId = `certificate-title-${id}`;

  return (
    <>
      <button
        type="button"
        onClick={modal.open}
        aria-haspopup="dialog"
        aria-controls={`certificate-${id}`}
      >
        {labels.education.viewCertificate}
      </button>
      <Modal
        modal={modal}
        id={`certificate-${id}`}
        className={styles.dialog}
        aria-labelledby={titleId}
      >
        <div className={styles.frame}>
          <header className={styles.bar}>
            <h3 id={titleId}>{title}</h3>
            <button
              type="button"
              className={styles.close}
              onClick={modal.close}
              aria-label={labels.certificate.close}
              autoFocus
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          </header>
          <div className={styles.scene}>
            <div
              ref={card}
              className={styles.card}
              style={
                { "--ratio": preview.width / preview.height } as CSSProperties
              }
              tabIndex={0}
              role="img"
              aria-label={`${preview.alt}. ${labels.certificate.cardAria}`}
              onKeyDown={onKeyDown}
            >
              <Image
                src={preview.src}
                alt=""
                width={preview.width}
                height={preview.height}
                sizes="(min-width: 1024px) 960px, 94vw"
                className={styles.image}
                draggable={false}
              />
            </div>
          </div>
          <footer className={styles.foot}>
            <p>
              <span className={styles.hintFine}>{labels.certificate.hint}</span>
              <span className={styles.hintTouch}>
                {labels.certificate.hintTouch}
              </span>
            </p>
            {file && (
              <ExtLink href={file} target="_blank" rel="noopener noreferrer">
                {labels.certificate.openFile} ↗
              </ExtLink>
            )}
          </footer>
        </div>
      </Modal>
    </>
  );
}
