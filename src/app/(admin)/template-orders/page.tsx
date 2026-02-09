import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import TemplateOrderList from './content/TemplateOrderList'

export const metadata: Metadata = { title: 'Template Orders' }

const TemplateOrdersPage = () => {
    return (
        <>
            <PageTItle title="TEMPLATE ORDERS" />
            <TemplateOrderList mode="admin" />
        </>
    )
}

export default TemplateOrdersPage
