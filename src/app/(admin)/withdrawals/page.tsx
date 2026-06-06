import { Metadata } from "next";
import WithdrawalList from "./content/WithdrawalList";

export const metadata: Metadata = {
  title: "Withdrawal Requests | Brantro",
};

const WithdrawalRequestsPage = () => {
  return <WithdrawalList />;
};

export default WithdrawalRequestsPage;
