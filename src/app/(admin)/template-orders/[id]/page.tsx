import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import TemplateOrderDetails from '../content/TemplateOrderDetails'

export const metadata: Metadata = { title: 'Template Order Details' }

const TemplateOrderDetailsPage = () => {
    return (
        <>
            <PageTItle title="TEMPLATE ORDER DETAILS" />
            <TemplateOrderDetails />
        </>
    )
}

export default TemplateOrderDetailsPage
