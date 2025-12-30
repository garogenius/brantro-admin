import PageTItle from '@/components/PageTItle'
import { Metadata } from 'next'
import SocialAccountList from './content/SocialAccountList'

export const metadata: Metadata = { title: 'Social Accounts' }

const SocialAccountsPage = () => {
  return (
    <>
      <PageTItle title="SOCIAL ACCOUNTS" />
      <SocialAccountList />
    </>
  )
}

export default SocialAccountsPage






