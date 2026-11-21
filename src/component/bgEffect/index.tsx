import { useEffect, useRef } from "react"

// 우아한 샴페인 블러쉬 & 페일 로즈 벚꽃 팔레트
const PETAL_PALETTES = [
  { inner: "#fdf6f7", outer: "#f5ccd5", stroke: "rgba(218, 152, 168, 0.18)" },
  { inner: "#fbf0f2", outer: "#efc0cc", stroke: "rgba(210, 144, 162, 0.16)" },
  { inner: "#fff9fa", outer: "#f8d8df", stroke: "rgba(222, 165, 178, 0.15)" },
  { inner: "#faebee", outer: "#e9b6c4", stroke: "rgba(205, 138, 156, 0.18)" },
]

/**
 * 개별 벚꽃 잎사귀 객체를 관리하는 클래스입니다.
 * 바람결에 흔들리며 회전하고 입체적으로 팔랑이는 봄 꽃잎 물리 효과를 구현합니다.
 */
class Petal {
  x: number = 0
  y: number = 0
  size: number = 0
  opacity: number = 0
  rotation: number = 0
  rotationSpeed: number = 0
  flip: number = 0
  flipSpeed: number = 0
  swayPhase: number = 0
  swaySpeed: number = 0
  swayAmplitude: number = 0
  xSpeed: number = 0
  ySpeed: number = 0
  palette: (typeof PETAL_PALETTES)[number]

  constructor(
    private width: number,
    private height: number,
    private ctx: CanvasRenderingContext2D,
    initialSpread: boolean = true,
  ) {
    this.palette =
      PETAL_PALETTES[Math.floor(Math.random() * PETAL_PALETTES.length)]
    this.initialize(initialSpread)
  }

  /**
   * 화면 크기 업데이트 시 경계 값을 갱신합니다.
   */
  setBounds(width: number, height: number) {
    this.width = width
    this.height = height
  }

  /**
   * 꽃잎의 크기, 투명도, 회전/흔들림 속도를 원근감 있게 초기화합니다.
   */
  initialize(initialSpread: boolean = false) {
    // 0(멀리 있는 작은 꽃잎) ~ 1(가까이 있는 큰 꽃잎) 깊이 값
    const depth = Math.random()
    this.size = 7 + depth * 9
    this.opacity = 0.52 + depth * 0.36
    this.palette =
      PETAL_PALETTES[Math.floor(Math.random() * PETAL_PALETTES.length)]

    if (initialSpread) {
      this.x = Math.random() * this.width
      this.y = Math.random() * this.height
    } else {
      // 화면 상단 또는 왼쪽 가장자리에서 자연스럽게 유입
      if (Math.random() < 0.72) {
        this.x = Math.random() * (this.width + 80) - 40
        this.y = -this.size * 2
      } else {
        this.x = -this.size * 2
        this.y = Math.random() * this.height * 0.65
      }
    }

    this.rotation = Math.random() * Math.PI * 2
    this.rotationSpeed = (Math.random() - 0.5) * 0.025
    this.flip = Math.random() * Math.PI * 2
    this.flipSpeed = 0.018 + Math.random() * 0.024

    // 봄바람에 좌우로 살랑이는 사인파 파라미터
    this.swayPhase = Math.random() * Math.PI * 2
    this.swaySpeed = 0.015 + Math.random() * 0.02
    this.swayAmplitude = 0.35 + depth * 0.55

    // 낙하 및 바람 이동 속도 (한층 여유롭고 우아한 속도감)
    this.xSpeed = 0.2 + depth * 0.38 + Math.random() * 0.2
    this.ySpeed = 0.42 + depth * 0.52 + Math.random() * 0.24
  }

  /**
   * 캔버스에 벚꽃잎 모양(끝부분 V자 노치 포함)을 부드러운 그라데이션으로 그립니다.
   */
  draw() {
    if (
      this.y > this.height + this.size * 2 ||
      this.x > this.width + this.size * 2
    ) {
      this.initialize(false)
    }

    const ctx = this.ctx
    const s = this.size
    // 입체감 있는 팔랑임 스케일 (너무 납작해지지 않도록 최소 두께 유지)
    const flipScale = 0.35 + 0.65 * Math.abs(Math.cos(this.flip))

    ctx.save()
    ctx.globalAlpha = this.opacity
    ctx.translate(this.x, this.y)
    ctx.rotate(this.rotation)
    ctx.scale(1, flipScale)

    const grad = ctx.createLinearGradient(0, -s, 0, s)
    grad.addColorStop(0, this.palette.outer)
    grad.addColorStop(0.6, this.palette.inner)
    grad.addColorStop(1, "#ffffff")

    ctx.beginPath()
    // 아래쪽 꼭짓점(꽃받침 쪽)에서 시작해 좌우로 둥글게 퍼지며 끝이 살짝 갈라진 벚꽃잎 패스
    ctx.moveTo(0, s * 0.85)
    ctx.bezierCurveTo(-s * 0.9, s * 0.35, -s * 0.85, -s * 0.65, -s * 0.22, -s * 0.92)
    ctx.lineTo(0, -s * 0.68)
    ctx.lineTo(s * 0.22, -s * 0.92)
    ctx.bezierCurveTo(s * 0.85, -s * 0.65, s * 0.9, s * 0.35, 0, s * 0.85)
    ctx.closePath()

    ctx.fillStyle = grad
    ctx.fill()
    ctx.lineWidth = 0.6
    ctx.strokeStyle = this.palette.stroke
    ctx.stroke()

    ctx.restore()
  }

  /**
   * 매 프레임 꽃잎의 위치와 회전 각도를 업데이트하고 렌더링합니다.
   */
  animate() {
    this.swayPhase += this.swaySpeed
    this.x += this.xSpeed + Math.sin(this.swayPhase) * this.swayAmplitude
    this.y += this.ySpeed
    this.rotation += this.rotationSpeed
    this.flip += this.flipSpeed
    this.draw()
  }
}

/**
 * 배경에 봄 벚꽃 잎사귀가 흩날리는 애니메이션 효과를 주는 컴포넌트입니다.
 *
 * @returns {JSX.Element} 배경 효과 컴포넌트
 */
export const BGEffect = ({ isIntroActive = false }: { isIntroActive?: boolean }) => {
  const ref = useRef<HTMLCanvasElement>({} as HTMLCanvasElement)
  const petalsRef = useRef<Petal[]>([])
  const animationFrameIdRef = useRef(0)

  useEffect(() => {
    // 모션 감소 설정을 켠 사용자에게는 애니메이션을 생략합니다.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return
    }

    const canvas = ref.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // 현재 캔버스의 배율(dpr)
    let dpr = 1

    /**
     * 캔버스 백킹 스토어를 실제 표시 크기에 맞춰 갱신합니다.
     *
     * [주의] 창 크기(window.innerWidth/innerHeight)가 아닌 캔버스 자체의
     * 사각형을 기준으로 삼습니다. 모바일에서 핀치 줌을 걸면 창 크기는
     * 순간적으로 작아지지만 캔버스가 그려지는 영역은 그대로이므로,
     * 창 크기 기준으로 계산하면 비트맵이 잘리거나 늘어난 채 남게 됩니다.
     */
    const updateCanvasSize = () => {
      const rect = canvas.getBoundingClientRect()
      const cssWidth = Math.max(1, rect.width || window.innerWidth)
      const cssHeight = Math.max(1, rect.height || window.innerHeight)
      dpr = Math.min(window.devicePixelRatio || 1, 2)

      const pixelWidth = Math.floor(cssWidth * dpr)
      const pixelHeight = Math.floor(cssHeight * dpr)
      // 크기가 그대로면 캔버스를 초기화하지 않는다(불필요한 잔상 방지)
      if (canvas.width !== pixelWidth) canvas.width = pixelWidth
      if (canvas.height !== pixelHeight) canvas.height = pixelHeight
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      return { w: cssWidth, h: cssHeight }
    }

    const { w: initW, h: initH } = updateCanvasSize()

    /**
     * 화면 크기에 따른 적절한 꽃잎 개수를 계산합니다.
     * 모바일에서도 봄 느낌이 충분히 살도록 최소/최대 개수를 보장합니다.
     */
    const getPetalNum = (w: number, h: number) => {
      return Math.max(16, Math.min(34, Math.floor((w * h) / 20000)))
    }

    const initializePetals = (w: number, h: number) => {
      const count = getPetalNum(w, h)
      const petals: Petal[] = []
      for (let i = 0; i < count; i++) {
        petals.push(new Petal(w, h, ctx, true))
      }
      petalsRef.current = petals
    }

    initializePetals(initW, initH)

    const render = () => {
      // 매 프레임 백킹 스토어 전체를 지워 잔상을 완전히 제거합니다.
      // (화면 크기와 무관하게 전체 영역을 지우므로 일부 영역만 남아
      //  꽃잎이 이어져 보이는 현상이 발생하지 않습니다.)
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      petalsRef.current.forEach((petal) => petal.animate())
      animationFrameIdRef.current = requestAnimationFrame(render)
    }

    render()

    const onResize = () => {
      const { w, h } = updateCanvasSize()
      petalsRef.current.forEach((petal) => petal.setBounds(w, h))
      const newPetalNum = getPetalNum(w, h)
      if (newPetalNum > petalsRef.current.length) {
        for (let i = petalsRef.current.length; i < newPetalNum; i++) {
          petalsRef.current.push(new Petal(w, h, ctx, true))
        }
      } else if (newPetalNum < petalsRef.current.length) {
        petalsRef.current.splice(newPetalNum)
      }
    }

    window.addEventListener("resize", onResize)
    // 모바일 핀치 줌 등 시각 뷰포트 변화도 함께 반영
    window.visualViewport?.addEventListener("resize", onResize)

    return () => {
      window.removeEventListener("resize", onResize)
      window.visualViewport?.removeEventListener("resize", onResize)
      cancelAnimationFrame(animationFrameIdRef.current)
    }
  }, [])

  return (
    <div
      className={`bg-effect ${isIntroActive ? "intro-active" : ""}`}
      aria-hidden="true"
    >
      <canvas ref={ref} />
    </div>
  )
}
