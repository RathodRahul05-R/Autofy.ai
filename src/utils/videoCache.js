import { useState, useEffect } from 'react'

const videoBlobCache = new Map()

/**
 * Fetches each unique video URL once as a full response and caches a local blob: URL
 * in memory. This prevents Chromium's HTTP disk cache from throwing
 * net::ERR_CACHE_OPERATION_NOT_SUPPORTED when multiple <video> elements (such as
 * cloned marquee slides) concurrently request byte ranges from the same MP4 URL.
 */
export function getCachedVideoUrl(rawPath) {
  if (!rawPath) return Promise.resolve('')
  const encoded = encodeURI(rawPath)

  if (!videoBlobCache.has(encoded)) {
    const promise = fetch(encoded, { cache: 'no-store' })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.blob()
      })
      .then((blob) => URL.createObjectURL(blob))
      .catch(() => encoded)

    videoBlobCache.set(encoded, promise)
  }

  return videoBlobCache.get(encoded)
}

export function useCachedVideoSrc(rawPath, enabled = true) {
  const [src, setSrc] = useState('')

  useEffect(() => {
    if (!enabled || !rawPath) return
    let active = true
    getCachedVideoUrl(rawPath).then((resolved) => {
      if (active) setSrc(resolved)
    })
    return () => {
      active = false
    }
  }, [rawPath, enabled])

  return src
}
