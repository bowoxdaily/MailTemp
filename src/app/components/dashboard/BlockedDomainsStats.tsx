"use client";
import { Icon } from "@iconify/react";

const BlockedDomainsStats = () => {
  return (
    <div className="rounded-xl shadow-xs bg-white dark:bg-darkgray p-6 relative w-full">
      <div className="flex items-center justify-between">
        <div>
          <h5 className="text-sm text-darklink dark:text-darklink font-normal mb-2">
            Blocked Domains
          </h5>
          <h2 className="text-3xl font-semibold">87</h2>
        </div>
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-lighterror dark:bg-lighterror/20">
          <Icon
            icon="solar:shield-warning-outline"
            className="text-error"
            height={24}
          />
        </div>
      </div>
      <div className="flex items-center gap-2 mt-4">
        <span className="flex items-center text-error text-sm font-medium">
          <Icon icon="solar:arrow-up-linear" height={16} />
          +3
        </span>
        <span className="text-sm text-darklink">this week</span>
      </div>
    </div>
  );
};

export default BlockedDomainsStats;
