import React from 'react'
import CategoryList from './contents/CategoryList'
import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'

export const metadata: Metadata = { title: 'Category List' }

const CategoryListPage = () => {
  return (
    <>
      <PageTItle title="CATEGORIES LIST" />
      <CategoryList />
    </>
  )
}

export default CategoryListPage
