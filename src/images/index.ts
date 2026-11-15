import coverImage from "./cover.jpg"

const photoModules = import.meta.glob<string>("./photo_*.jpg", {
  eager: true,
  import: "default",
})

const sortedPhotos = Object.keys(photoModules)
  .sort()
  .map((key) => photoModules[key])

/**
 * 메인 커버 대표 이미지 (DYL_0778)
 */
export const COVER_IMAGE = coverImage

/**
 * 웨딩 갤러리 이미지 전체 목록 (cover.jpg + photo_*.jpg 자동 로드)
 */
export const GALLERY_IMAGES = [coverImage, ...sortedPhotos]
