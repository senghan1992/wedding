import { useEffect, useRef, useState } from "react"
import { BRIDE_FULLNAME, GROOM_FULLNAME, WEDDING_DATE } from "../../const"
import "./index.scss"

interface IntroSplashProps {
  /** 인트로가 걷히기 시작할 때(본문 등장 타이밍) 호출됩니다 */
  onStartReveal: () => void
  /** 인트로가 완전히 사라진 뒤 DOM에서 제거할 때 호출됩니다 */
  onComplete: () => void
}

/**
 * 페이지 최초 진입 시 화사한 봄 벚꽃과 함께 인사하는 오프닝 인트로 컴포넌트입니다.
 * 일정 시간이 지나면 부드럽게 걷히며, 화면을 탭하면 즉시 스킵할 수 있습니다.
 */
export const IntroSplash = ({ onStartReveal, onComplete }: IntroSplashProps) => {
  const [leaving, setLeaving] = useState(false)
  const triggeredRef = useRef(false)

  const triggerExit = () => {
    if (triggeredRef.current) return
    triggeredRef.current = true
    setLeaving(true)
    onStartReveal()
    window.setTimeout(() => {
      onComplete()
    }, 900)
  }

  useEffect(() => {
    // 모션 감소 설정 시 즉시 본문을 보여줍니다.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onStartReveal()
      onComplete()
      return
    }

    const timer = window.setTimeout(() => {
      triggerExit()
    }, 2200)

    return () => window.clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div
      className={`intro-splash ${leaving ? "is-leaving" : ""}`}
      onClick={triggerExit}
      role="button"
      tabIndex={0}
      aria-label="오프닝 인트로 건너뛰기"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") triggerExit()
      }}
    >
      {/* 따뜻한 봄 햇살 글로우 */}
      <div className="intro-bloom" aria-hidden="true" />
      <div className="intro-bloom secondary" aria-hidden="true" />

      <div className="intro-content">
        {/* 피어나는 벚꽃 SVG 심볼 */}
        <div className="intro-blossom-wrap" aria-hidden="true">
          <svg
            className="intro-blossom-svg"
            viewBox="0 0 80 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g className="blossom-petals">
              {[0, 72, 144, 216, 288].map((angle) => (
                <path
                  key={angle}
                  d="M40 38 C32 24, 30 12, 37 8 L40 12 L43 8 C50 12, 48 24, 40 38 Z"
                  fill="url(#petalGrad)"
                  stroke="rgba(225, 142, 162, 0.45)"
                  strokeWidth="0.8"
                  transform={`rotate(${angle} 40 40)`}
                />
              ))}
            </g>
            <circle cx="40" cy="40" r="3.5" fill="#e9a2b2" />
            <circle cx="40" cy="40" r="1.6" fill="#fff5f7" />
            <defs>
              <linearGradient id="petalGrad" x1="40" y1="8" x2="40" y2="38" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#f7b6c4" />
                <stop offset="65%" stopColor="#fde3e9" />
                <stop offset="100%" stopColor="#ffffff" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <span className="intro-eyebrow">WEDDING INVITATION</span>
        <h1 className="intro-script">Our Spring Day</h1>

        <div className="intro-divider" aria-hidden="true">
          <span className="line" />
          <span className="dot" />
          <span className="line" />
        </div>

        <div className="intro-names">
          <span>{GROOM_FULLNAME}</span>
          <span className="amp">&amp;</span>
          <span>{BRIDE_FULLNAME}</span>
        </div>

        <p className="intro-date">{WEDDING_DATE.format("YYYY. MM. DD")}</p>
      </div>

      <span className="intro-skip-hint">화면을 터치하면 바로 입장합니다</span>
    </div>
  )
}
