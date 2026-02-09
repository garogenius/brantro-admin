import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import CreativeOrderDetails from '../content/CreativeOrderDetails'

export const metadata: Metadata = { title: 'Creative Order Details' }

const CreativeOrderDetailsPage = () => {
    return (
        <>
            <PageTItle title="CREATIVE ORDER DETAILS" />
            <CreativeOrderDetails />
        </>
    )
}

export default CreativeOrderDetailsPage
