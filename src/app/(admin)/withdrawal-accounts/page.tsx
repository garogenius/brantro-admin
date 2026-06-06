import { Metadata } from "next";
import WithdrawalAccountList from "./content/WithdrawalAccountList";

export const metadata: Metadata = {
  title: "Withdrawal Accounts | Brantro",
};

const WithdrawalAccountsPage = () => {
  return <WithdrawalAccountList />;
};

export default WithdrawalAccountsPage;
