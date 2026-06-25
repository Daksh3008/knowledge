import { readFileSync } from 'fs'
import { join } from 'path'
import LessonViewer from '@/components/lesson-viewer'

function extractTitle(html: string): string {
  const match = html.match(/<h1>(.*?)<\/h1>/)
  return match ? match[1].replace(/<[^>]*>/g, '').trim() : 'Lesson'
}

export default function LessonPage({ params }: { params: { slug: string[] } }) {
  const slug = params.slug.join('/')
  const lessonPath = join(process.cwd(), '..', 'lessons', slug + '.html')

  try {
    const html = readFileSync(lessonPath, 'utf-8')
    const title = extractTitle(html)
    return <LessonViewer html={html} title={title} lessonId={slug} />
  } catch {
    return <div className="flex items-center justify-center h-screen text-white">Lesson not found</div>
  }
}
