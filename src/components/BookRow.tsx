import React from 'react'
import type { Book } from '../types/book'

type BookRowProps = {
  book: Book
}

export const BookRow: React.FC<BookRowProps> = ({ book }) => {
  return (
    <tr>
      <td>{book.id}</td>
      <td>{book.title}</td>
      <td>{book.author}</td>
      <td>{book.price.toLocaleString()}円</td>
      <td>{book.categoryId}</td>
    </tr>
  )
}