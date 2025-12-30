import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import WalletTransactions from './content/WalletTransactions'

export const metadata: Metadata = { title: 'Wallet' }

const WalletPage = () => {
  return (
    <>
      <PageTItle title="WALLET & TRANSACTIONS" />
      <WalletTransactions />
    </>
  )
}

export default WalletPage
