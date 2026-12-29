import { auth, clerkClient } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Navbar from "../_components/navbar";
import Footer from "../_components/footer";
import TimeSelect from "./_components/time-select";
import { isMatch } from "date-fns";
import { getDashboard } from "../_data/get-dashboard";
import DashboardView from "./_components/dashboard-view";
import { canUserAddTransaction } from "../_data/can-user-add-transaction";
import AiReportButton from "./_components/ai-report-button";

interface HomeProps {
  searchParams: {
    month: string;
    year: string;
  };
}

const Home = async ({ searchParams: { month, year } }: HomeProps) => {
  const { userId } = await auth();

  if (!userId) {
    redirect("/login");
  }

  const currentMonth = new Date().getMonth() + 1;
  const currentYear = new Date().getFullYear();

  const formattedMonth =
    month?.padStart(2, "0") ?? String(currentMonth).padStart(2, "0");
  const formattedYear = year ?? String(currentYear);
  const formattedDate = `${formattedYear}-${formattedMonth}`;

  const monthIsInvalid = !isMatch(formattedMonth, "MM");

  if (monthIsInvalid) {
    redirect(`?year=${formattedYear}&month=${formattedMonth}`);
  }

  const [dashboard, userCanAddTransaction, user] = await Promise.all([
    getDashboard(`${formattedDate}`),
    canUserAddTransaction(),
    clerkClient().users.getUser(userId),
  ]);

  return (
    <>
      <Navbar />
      <DashboardView
        period={formattedDate}
        dashboard={dashboard}
        userCanAddTransaction={userCanAddTransaction}
        controls={
          <>
            <TimeSelect />
            <AiReportButton
              date={`${formattedDate}`}
              hasPremiumPlan={
                user?.publicMetadata?.subscriptionPlan === "premium"
              }
            />
          </>
        }
      />
      <Footer />
    </>
  );
};

export default Home;
