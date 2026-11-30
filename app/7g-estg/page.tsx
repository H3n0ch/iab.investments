import { ArticleView, articleMetadata } from '@/components/ArticleView'
import { getArticle } from '@/lib/wissen'

const article = getArticle('7g-estg')!

export const metadata = articleMetadata(article)

export default function Page() {
  return <ArticleView article={article} />
}
