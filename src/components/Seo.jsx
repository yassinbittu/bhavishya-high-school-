import { useEffect } from 'react'

export default function Seo({ title, description }) {
  useEffect(() => {
    document.title = `${title} | Bhavishya High School, Hanamkonda`
    const set = (sel, attr, val) => document.head.querySelector(sel)?.setAttribute(attr, val)
    set('meta[name="description"]', 'content', description)
    set('meta[property="og:title"]', 'content', `${title} | Bhavishya High School`)
    set('meta[property="og:description"]', 'content', description)
  }, [title, description])
  return null
}
