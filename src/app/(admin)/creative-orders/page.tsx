import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import CreativeOrderList from './content/CreativeOrderList'

export const metadata: Metadata = { title: 'Creative Orders' }

const CreativeOrdersPage = () => {
    return (
        <>
            <PageTItle title="CREATIVE ORDERS" />
            <CreativeOrderList mode="admin" />
        </>
    )
}

export default CreativeOrdersPage
