import React from 'react'
import type { Book } from '../types/book'

type BookRowProps = {
  book: Book
  onDelete: (id: number) => void
}

export const BookRow: React.FC<BookRowProps> = ({ book, onDelete }) => {
  return (
    <tr>
      <td>{book.id}</td>
      <td>{book.title}</td>
      <td>{book.author}</td>
      <td>{book.price.toLocaleString()}円</td>
      <td>{book.categoryId}</td>
      <td>
        <button onClick={() => onDelete(book.id)}>削除</button>
      </td>
    </tr>
  )
}