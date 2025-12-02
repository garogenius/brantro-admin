import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import CreativeList from './content/CreativeList'

export const metadata: Metadata = { title: 'Creatives' }

const CreativesPage = () => {
  return (
    <>
      <PageTItle title="CREATIVES" />
      <CreativeList />
    </>
  )
}

export default CreativesPage
