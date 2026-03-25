import ActiveEmailsStats from "../components/dashboard/ActiveEmailsStats";
import TotalUsersStats from "../components/dashboard/TotalUsersStats";
import EmailsProcessedStats from "../components/dashboard/EmailsProcessedStats";
import BlockedDomainsStats from "../components/dashboard/BlockedDomainsStats";
import EmailActivityChart from "../components/dashboard/EmailActivityChart";
import EmailDistribution from "../components/dashboard/EmailDistribution";
import RecentEmails from "../components/dashboard/RecentEmails";

const page = () => {
  return (
    <>
      <div className="grid grid-cols-12 gap-30">
        {/* Stats Cards Row */}
        <div className="lg:col-span-3 md:col-span-6 col-span-12">
          <ActiveEmailsStats />
        </div>
        <div className="lg:col-span-3 md:col-span-6 col-span-12">
          <TotalUsersStats />
        </div>
        <div className="lg:col-span-3 md:col-span-6 col-span-12">
          <EmailsProcessedStats />
        </div>
        <div className="lg:col-span-3 md:col-span-6 col-span-12">
          <BlockedDomainsStats />
        </div>

        {/* Charts Row */}
        <div className="lg:col-span-8 col-span-12">
          <EmailActivityChart />
        </div>
        <div className="lg:col-span-4 col-span-12">
          <EmailDistribution />
        </div>

        {/* Recent Emails Table */}
        <div className="col-span-12">
          <RecentEmails />
        </div>
      </div>
    </>
  );
};

export default page;
