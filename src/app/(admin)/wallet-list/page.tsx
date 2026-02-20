import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import WalletList from './content/WalletList'

export const metadata: Metadata = { title: 'Wallet List' }

const WalletListPage = () => {
    return (
        <>
            <PageTItle title="ADMIN WALLET MANAGEMENT" />
            <WalletList />
        </>
    )
}

export default WalletListPage
