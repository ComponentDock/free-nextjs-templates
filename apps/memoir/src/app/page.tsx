import { Layout } from '../components/Layout'

/**
 * Memoir — three-column editorial blog. Section order matches the React
 * twin 1:1: toggle → fixed sidebar [nav, wordmark, subscribe, copyright]
 * → main [12 blog entries, pagination] → widget column → footer credit
 * bar. The twin's `App` held no shared state (its only effect set
 * `document.title`), so this page is a plain server component; the title
 * lives in the `metadata` export of `layout.tsx`.
 */
export default function Page() {
  return <Layout />
}
