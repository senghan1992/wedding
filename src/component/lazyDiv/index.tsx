import { HTMLAttributes, useEffect, useRef } from "react"

interface LazyDivProps extends HTMLAttributes<HTMLDivElement> {
  /** false인 경우 애니메이션 트리거를 대기합니다 (예: 오프닝 인트로 종료 후 시작). */
  enabled?: boolean
}

/**
 * 스크롤에 따라 화면에 나타날 때 애니메이션 효과를 주는 컨테이너 컴포넌트입니다.
 * IntersectionObserver를 사용하여 구현되었습니다.
 *
 * @param {LazyDivProps} props - div 요소의 속성들 및 활성화 여부
 * @returns {JSX.Element} 애니메이션 효과가 적용된 div 요소
 */
export const LazyDiv = ({ enabled = true, ...props }: LazyDivProps) => {
  const ref = useRef({} as HTMLDivElement)

  useEffect(() => {
    if (!enabled) return
    const divElement = ref.current
    // 요소가 화면에 일정 비율(18%) 이상 나타날 때 애니메이션을 트리거하여 스냅 직후 자연스럽게 재생합니다.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // 화면에 나타나면 'lazy-active' 클래스를 추가하여 애니메이션을 트리거합니다.
            entry.target.classList.add("lazy-active")
            // 한 번 애니메이션이 동작하면 더 이상 감시하지 않습니다.
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.18 },
    )
    observer.observe(divElement)

    return () => observer.disconnect()
  }, [enabled])
  return <div ref={ref} {...props} />
}
