import { readFileSync, readdirSync, writeFileSync, existsSync, mkdirSync } from 'fs'
import { join } from 'path'

const lessonsDir = join(import.meta.dirname, '..', '..', 'lessons')
const publicDir = join(import.meta.dirname, '..', 'public', 'data')

if (!existsSync(join(publicDir))) mkdirSync(publicDir, { recursive: true })

function extractTitle(html) {
  const match = html.match(/<h1>(.*?)<\/h1>/)
  return match ? match[1].replace(/<[^>]*>/g, '').trim() : 'Untitled'
}

function extractDescription(html) {
  const match = html.match(/<p><strong>.*?<\/strong> — (.*?)\./)
  return match ? match[1] : ''
}

function walkDir(dir, basePath = '') {
  const entries = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = join(dir, entry.name)
    if (entry.isDirectory() && !entry.name.startsWith('.')) {
      entries.push(...walkDir(fullPath, join(basePath, entry.name)))
    } else if (entry.name.endsWith('.html') && entry.name !== 'index.html') {
      entries.push({ path: join(basePath, entry.name), fullPath })
    }
  }
  return entries
}

const files = walkDir(lessonsDir)
const nodes = []
const edges = []

for (const file of files) {
  const html = readFileSync(file.fullPath, 'utf-8')
  const title = extractTitle(html)
  const desc = extractDescription(html)
  const topic = file.path.split(/[\\/]/)[0]
  nodes.push({
    id: file.path.replace(/\\/g, '/').replace('.html', ''),
    title,
    description: desc,
    topic,
    path: '/lessons/' + file.path.replace(/\\/g, '/').replace('.html', ''),
  })
}

// Build edges: lessons in same topic directory are connected
const topicGroups = {}
for (const node of nodes) {
  if (!topicGroups[node.topic]) topicGroups[node.topic] = []
  topicGroups[node.topic].push(node)
}

for (const [, group] of Object.entries(topicGroups)) {
  for (let i = 0; i < group.length; i++) {
    for (let j = i + 1; j < group.length; j++) {
      edges.push({ source: group[i].id, target: group[j].id, label: 'same topic' })
    }
  }
}

// Cross-reference edges: topics that mention each other's names
const topicKeywords = {
  foundations: ['neuron', 'backprop', 'gradient', 'neural network'],
  'modern-architecture': ['transformer', 'attention', 'positional encoding', 'kv-cache'],
  llms: ['llm', 'fine-tuning', 'rag', 'prompt', 'rlhf', 'alignment'],
}

for (const node of nodes) {
  const html = readFileSync(join(lessonsDir, node.id + '.html'), 'utf-8').toLowerCase()
  const keywords = topicKeywords[node.topic] || []
  for (const other of nodes) {
    if (other.id === node.id) continue
    if (other.topic === node.topic) continue
    const otherName = other.title.toLowerCase().split(' ').slice(0, 2).join(' ')
    if (html.includes(otherName) && !edges.find(e => (e.source === node.id && e.target === other.id) || (e.source === other.id && e.target === node.id))) {
      edges.push({ source: node.id, target: other.id, label: 'references' })
    }
  }
}

writeFileSync(join(publicDir, 'topics.json'), JSON.stringify({ nodes, edges }, null, 2))
console.log(`Generated ${nodes.length} nodes and ${edges.length} edges`)
