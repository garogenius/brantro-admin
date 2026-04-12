import PageTItle from '@/components/PageTItle'
import AdSlotAddUpdate from '../../content/AdSlotAddUpdate'

const AdSlotUpdatePage = ({ params }: { params: { id: string } }) => {
  return (
    <>
      <PageTItle title="UPDATE AD SLOT" />
      <AdSlotAddUpdate id={Number(params.id)} />
    </>
  )
}

export default AdSlotUpdatePage
