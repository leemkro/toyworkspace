import Database from 'better-sqlite3'
import { drizzle } from 'drizzle-orm/better-sqlite3'
import { resolve } from 'path'
import * as schema from '../database/schema'

// DB 파일 경로 (프로젝트 루트에 저장)
const dbPath = resolve(process.cwd(), 'todos.db')

// SQLite 인스턴스 생성
const sqlite = new Database(dbPath)

// Drizzle ORM 인스턴스 생성
export const db = drizzle(sqlite, { schema })

// 테이블 생성 (Drizzle migrate 대신 간단하게)
sqlite.exec(`
  CREATE TABLE IF NOT EXISTS todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    completed INTEGER DEFAULT 0 NOT NULL,
    created_at INTEGER DEFAULT (unixepoch())
  )
`)

// 초기 데이터 삽입 (테이블이 비어있을 경우에만)
const count = sqlite.prepare('SELECT COUNT(*) as count FROM todos').get() as { count: number }

if (count.count === 0) {
  const insert = sqlite.prepare('INSERT INTO todos (title, completed) VALUES (?, ?)')
  
  insert.run('Nuxt 서버 API 이해하기', 1)
  insert.run('풀스택 앱 만들기', 0)
  insert.run('DB 연동하기', 1)
  insert.run('Drizzle ORM 도입하기', 1)
  
  console.log('✅ 초기 데이터가 삽입되었습니다.')
}

console.log('✅ Drizzle ORM이 초기화되었습니다.')

