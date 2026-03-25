"use client";
import { Icon } from "@iconify/react";

const ActiveEmailsStats = () => {
  return (
    <div className="rounded-xl shadow-xs bg-white dark:bg-darkgray p-6 relative w-full">
      <div className="flex items-center justify-between">
        <div>
          <h5 className="text-sm text-darklink dark:text-darklink font-normal mb-2">
            Active Temp Emails
          </h5>
          <h2 className="text-3xl font-semibold">243</h2>
        </div>
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-lightprimary dark:bg-lightprimary/20">
          <Icon
            icon="solar:letter-linear"
            className="text-primary"
            height={24}
          />
        </div>
      </div>
      <div className="flex items-center gap-2 mt-4">
        <span className="flex items-center text-success text-sm font-medium">
          <Icon icon="solar:arrow-up-linear" height={16} />
          +12.5%
        </span>
        <span className="text-sm text-darklink">from last week</span>
      </div>
    </div>
  );
};

export default ActiveEmailsStats;
