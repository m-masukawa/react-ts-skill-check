import { useState } from 'react'
import { useForm } from 'react-hook-form'
import './App.css'
import type { BookInput, Category } from './types/book'
import { BookRow } from './components/BookRow'
import { useBooks } from './hooks/useBooks'

// db.json から提供された初期データ
const INITIAL_CATEGORIES: Category[] = [
  { id: 1, name: "技術書" },
  { id: 2, name: "小説" },
  { id: 3, name: "ビジネス" },
  { id: 4, name: "デザイン" }
]

function App() {
  // 1. カスタムフックから状態と関数を抽出
  const { books, loading, error, addBook, deleteBook } = useBooks()
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | 'all'>('all')

  const { register, handleSubmit, reset, formState: { errors } } = useForm<BookInput>()

  // 2. フィルタ後の配列の計算
  const filteredBooks = selectedCategoryId === 'all'
    ? books
    : books.filter(b => b.categoryId === selectedCategoryId)

  const handleAddBook = async (data: BookInput) => {
    await addBook(data)
    reset()
  }

  const handleDeleteBook = async (id: number) => {
    if (window.confirm('本当に削除しますか？')) {
      await deleteBook(id)
    }
  }

  return (
    <main style={{ maxWidth: 880, margin: '40px auto', padding: '0 16px', fontFamily: 'sans-serif' }}>
      <h1>📚 書籍管理 スキルチェック (API連携版)</h1>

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

      {/* 3. ローディングとエラーの状態表示 */}
      {loading && <p style={{ color: '#007bff', fontWeight: 'bold' }}>データを読み込み中...</p>}
      {error && <p style={{ color: 'red', fontWeight: 'bold' }}>エラー: {error}</p>}

      {!loading && !error && filteredBooks.length === 0 ? (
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