import { AfaRechner } from '@/components/AfaRechner'
import { ArticleView, articleMetadata } from '@/components/ArticleView'
import { getArticle } from '@/lib/wissen'

const article = getArticle('afa-rechner')!

export const metadata = articleMetadata(article)

export default function Page() {
  return <ArticleView article={article} tool={<AfaRechner />} />
}
