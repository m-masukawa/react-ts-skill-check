import './App.css'
import type { Book } from './types/book'
import { BookRow } from './components/BookRow'

// 1. 基礎課題用のテストデータ（db.json から数件模したもの）
// const MOCK_BOOKS: Book[] = [
//   { id: 1, title: 'React実践の教科書', author: '山田太郎', price: 2980, categoryId: 1 },
//   { id: 2, title: 'TypeScript入門', author: '鈴木一郎', price: 2400, categoryId: 1 },
//   { id: 3, title: 'Webデザインの基本', author: '佐藤花子', price: 3000, categoryId: 2 },
// ]

const MOCK_BOOKS: Book[] = []

function App() {
  const books = MOCK_BOOKS

  return (
    <main style={{ maxWidth: 880, margin: '40px auto', padding: '0 16px', fontFamily: 'sans-serif' }}>
      <h1>📚 書籍管理 スキルチェック</h1>

      <h2>書籍一覧</h2>

      {books.length === 0 ? (
        <p style={{ color: '#ff4d4f', fontWeight: 'bold' }}>書籍がありません</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '16px' }} border={1}>
          <thead>
            <tr style={{ backgroundColor: '#f5f5f5' }}>
              <th>ID</th>
              <th>タイトル</th>
              <th>著者</th>
              <th>価格</th>
              <th>カテゴリID</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <BookRow key={book.id} book={book} />
            ))}
          </tbody>
        </table>
      )}
    </main>
  )
}

export default App