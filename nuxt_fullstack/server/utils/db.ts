import Database from 'better-sqlite3'
import { resolve } from 'path'

// DB 파일 경로 (프로젝트 루트에 저장)
const dbPath = resolve(process.cwd(), 'todos.db')

// DB 인스턴스 생성
const db = new Database(dbPath)

// 테이블 생성 (없을 경우에만)
db.exec(`
  CREATE TABLE IF NOT EXISTS todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    completed INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`)

// 초기 데이터 삽입 (테이블이 비어있을 경우에만)
const count = db.prepare('SELECT COUNT(*) as count FROM todos').get() as { count: number }

if (count.count === 0) {
  const insert = db.prepare('INSERT INTO todos (title, completed) VALUES (?, ?)')
  
  insert.run('Nuxt 서버 API 이해하기', 1)
  insert.run('풀스택 앱 만들기', 0)
  insert.run('DB 연동하기', 0)
  
  console.log('초기 데이터가 삽입되었습니다.')
}

export default db
