import { useState } from 'react'
import { useForm } from 'react-hook-form'
import './App.css'
import type { Book, BookInput, Category } from './types/book'
import { BookRow } from './components/BookRow'

// db.json から提供された初期データ
const INITIAL_CATEGORIES: Category[] = [
  { id: 1, name: "技術書" },
  { id: 2, name: "小説" },
  { id: 3, name: "ビジネス" },
  { id: 4, name: "デザイン" }
]

const INITIAL_BOOKS: Book[] = [
  { id: 1, title: "はじめてのTypeScript", author: "山田 太郎", categoryId: 1, price: 2800 },
  { id: 2, title: "実践Reactフック", author: "鈴木 花子", categoryId: 1, price: 3200 },
  { id: 3, title: "型で考える設計", author: "田中 次郎", categoryId: 1, price: 3000 },
  { id: 4, title: "やさしいWeb API", author: "佐藤 三郎", categoryId: 1, price: 2600 },
  { id: 5, title: "夜明けの向こう側", author: "中村 さくら", categoryId: 2, price: 1500 },
  { id: 6, title: "海辺の図書館", author: "小林 健", categoryId: 2, price: 1600 },
  { id: 7, title: "星を数える夜に", author: "加藤 美咲", categoryId: 2, price: 1700 },
  { id: 8, title: "チーム開発の教科書", author: "渡辺 亮", categoryId: 3, price: 2400 },
  { id: 9, title: "はじめてのマネジメント", author: "伊藤 真", categoryId: 3, price: 2200 },
  { id: 10, title: "数字に強くなる会計入門", author: "松本 由美", categoryId: 3, price: 2000 },
  { id: 11, title: "UIデザインの原則", author: "木村 拓也", categoryId: 4, price: 3400 },
  { id: 12, title: "配色の教科書", author: "林 七海", categoryId: 4, price: 2900 },
  { id: 13, title: "使いやすさの心理学", author: "清水 大輔", categoryId: 4, price: 3100 },
  { id: 14, title: "リーダブルTypeScript", author: "山田 太郎", categoryId: 1, price: 2700 },
  { id: 15, title: "続・夜明けの向こう側", author: "中村 さくら", categoryId: 2, price: 1600 },
  { id: 16, title: "マーケティング超入門", author: "吉田 香織", categoryId: 3, price: 2100 }
]

function App() {
  // 1. 各種状態（State）の定義
  const [books, setBooks] = useState<Book[]>(INITIAL_BOOKS)
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | 'all'>('all')

  // 2. React Hook Form の初期化
  const { register, handleSubmit, reset, formState: { errors } } = useForm<BookInput>()

  // 3. フィルタ後の配列（計算によって導出）
  const filteredBooks = selectedCategoryId === 'all'
    ? books
    : books.filter(b => b.categoryId === selectedCategoryId)

  // 4. 追加処理（C）
  const handleAddBook = (data: BookInput) => {
    const newBook: Book = {
      id: books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1, // 簡易的な採番
      title: data.title,
      author: data.author,
      price: Number(data.price), // inputから取得した値は文字列になる場合があるため数値化
      categoryId: Number(data.categoryId)
    }
    setBooks([...books, newBook])
    reset() // フォームをリセット
  }

  // 5. 削除処理（D）
  const handleDeleteBook = (id: number) => {
    if (window.confirm('本当に削除しますか？')) {
      setBooks(books.filter(b => b.id !== id))
    }
  }

  return (
    <main style={{ maxWidth: 880, margin: '40px auto', padding: '0 16px', fontFamily: 'sans-serif' }}>
      <h1>📚 書籍管理 スキルチェック</h1>

      {/* --- 登録フォームセクション --- */}
      <section style={{ border: '1px solid #ccc', padding: '16px', marginBottom: '24px', borderRadius: '4px' }}>
        <h2>新規書籍登録</h2>
        <form onSubmit={handleSubmit(handleAddBook)}>
          <div style={{ marginBottom: '8px' }}>
            <label style={{ display: 'block' }}>タイトル</label>
            <input {...register('title', { required: 'タイトルは必須です' })} />
            {errors.title && <p style={{ color: 'red', margin: '4px 0 0' }}>{errors.title.message}</p>}
          </div>

          <div style={{ marginBottom: '8px' }}>
            <label style={{ display: 'block' }}>著者</label>
            <input {...register('author', { required: '著者は必須です' })} />
            {errors.author && <p style={{ color: 'red', margin: '4px 0 0' }}>{errors.author.message}</p>}
          </div>

          <div style={{ marginBottom: '8px' }}>
            <label style={{ display: 'block' }}>価格</label>
            <input type="number" {...register('price', { required: '価格は必須です', min: { value: 0, message: '0円以上で入力してください' } })} />
            {errors.price && <p style={{ color: 'red', margin: '4px 0 0' }}>{errors.price.message}</p>}
          </div>

          <div style={{ marginBottom: '12px' }}>
            <label style={{ display: 'block' }}>カテゴリ</label>
            <select {...register('categoryId', { required: 'カテゴリを選択してください' })}>
              <option value="">選択してください</option>
              {INITIAL_CATEGORIES.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            {errors.categoryId && <p style={{ color: 'red', margin: '4px 0 0' }}>{errors.categoryId.message}</p>}
          </div>

          <button type="submit">追加する</button>
        </form>
      </section>

      {/* --- フィルタUIセクション --- */}
      <section style={{ marginBottom: '16px' }}>
        <label style={{ marginRight: '8px', fontWeight: 'bold' }}>カテゴリ絞り込み:</label>
        <select 
          value={selectedCategoryId} 
          onChange={(e) => setSelectedCategoryId(e.target.value === 'all' ? 'all' : Number(e.target.value))}
        >
          <option value="all">すべて</option>
          {INITIAL_CATEGORIES.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </section>

      {/* --- 一覧表示セクション --- */}
      <h2>書籍一覧 ({filteredBooks.length}件)</h2>
      {filteredBooks.length === 0 ? (
        <p style={{ color: '#ff4d4f', fontWeight: 'bold' }}>書籍がありません</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }} border={1}>
          <thead>
            <tr style={{ backgroundColor: '#f5f5f5' }}>
              <th>ID</th>
              <th>タイトル</th>
              <th>著者</th>
              <th>価格</th>
              <th>カテゴリID</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            {filteredBooks.map((book) => (
              <BookRow key={book.id} book={book} onDelete={handleDeleteBook} />
            ))}
          </tbody>
        </table>
      )}
    </main>
  )
}

export default App