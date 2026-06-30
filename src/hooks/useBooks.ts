import { useState, useEffect } from 'react'
import axios from 'axios'
import type { Book, BookInput } from '../types/book'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001'

function isBook(v: any): v is Book {
  return (
    v &&
    typeof v === 'object' &&
    typeof v.id === 'number' &&
    typeof v.title === 'string' &&
    typeof v.author === 'string' &&
    typeof v.price === 'number' &&
    typeof v.categoryId === 'number'
  )
}

function isBookArray(v: unknown): v is Book[] {
  return Array.isArray(v) && v.every(isBook)
}

export function useBooks() {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  const fetchBooks = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await axios.get(`${API_BASE_URL}/books?_expand=category`)
      
      if (isBookArray(response.data)) {
        setBooks(response.data)
      } else {
        throw new Error('APIから不正なデータ構造が返却されました')
      }
    } catch (err: any) {
      setError(err.message || 'データの取得に失敗しました')
    } finally {
      setLoading(false)
    }
  }

  const addBook = async (inputData: BookInput) => {
    try {
      await axios.post(`${API_BASE_URL}/books`, {
        ...inputData,
        price: Number(inputData.price),
        categoryId: Number(inputData.categoryId)
      })
      await fetchBooks()
    } catch (err) {
      alert('書籍の登録に失敗しました')
    }
  }

  const deleteBook = async (id: number) => {
    try {
      await axios.delete(`${API_BASE_URL}/books/${id}`)
      await fetchBooks()
    } catch (err) {
      alert('書籍の削除に失敗しました')
    }
  }

  useEffect(() => {
    fetchBooks()
  }, [])

  return { books, loading, error, addBook, deleteBook }
}