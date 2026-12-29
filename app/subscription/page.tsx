import { auth, clerkClient } from "@clerk/nextjs/server";
import Navbar from "../_components/navbar";
import { redirect } from "next/navigation";
import SubscriptionView from "./_components/subscription-view";
import { getCurrentMonthTransactions } from "../_data/get-current-month-transactions";
import Footer from "../_components/footer";

const SubscriptionPage = async () => {
  const { userId } = await auth();

  if (!userId) {
    redirect("/login");
  }

  const user = await clerkClient().users.getUser(userId);
  const hasSubscription = user?.publicMetadata.subscriptionPlan === "premium";
  const currentMonthTransactions = await getCurrentMonthTransactions();

  return (
    <>
      <Navbar />
      <SubscriptionView
        hasSubscription={hasSubscription}
        currentMonthTransactions={currentMonthTransactions}
      />
      <Footer />
    </>
  );
};

export default SubscriptionPage;
