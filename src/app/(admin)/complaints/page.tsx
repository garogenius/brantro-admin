import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import ComplaintList from './content/ComplaintList'

export const metadata: Metadata = { title: 'Complaints' }

const ComplaintsPage = () => {
  return (
    <>
      <PageTItle title="COMPLAINTS" />
      <ComplaintList />
    </>
  )
}

export default ComplaintsPage
