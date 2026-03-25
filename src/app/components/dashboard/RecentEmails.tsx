"use client";
import { Icon } from "@iconify/react";

const RecentEmailsData = [
  {
    email: "temp_abc123@mailtemp.io",
    createdAt: "2 min ago",
    messagesCount: 3,
    status: "active",
  },
  {
    email: "temp_xyz789@mailtemp.io",
    createdAt: "5 min ago",
    messagesCount: 1,
    status: "active",
  },
  {
    email: "temp_def456@mailtemp.io",
    createdAt: "15 min ago",
    messagesCount: 7,
    status: "active",
  },
  {
    email: "temp_ghi321@mailtemp.io",
    createdAt: "1 hour ago",
    messagesCount: 0,
    status: "expired",
  },
  {
    email: "temp_jkl654@mailtemp.io",
    createdAt: "2 hours ago",
    messagesCount: 12,
    status: "expired",
  },
];

const RecentEmails = () => {
  return (
    <div className="rounded-xl shadow-xs bg-white dark:bg-darkgray p-6 relative w-full">
      <h5 className="card-title mb-4">Recent Temporary Emails</h5>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-border dark:border-darkborder">
              <th className="pb-3 text-sm font-semibold">Email Address</th>
              <th className="pb-3 text-sm font-semibold">Created</th>
              <th className="pb-3 text-sm font-semibold">Messages</th>
              <th className="pb-3 text-sm font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {RecentEmailsData.map((item, i) => (
              <tr
                key={i}
                className="border-b border-border dark:border-darkborder hover:bg-muted/50"
              >
                <td className="py-3">
                  <div className="flex items-center gap-2">
                    <Icon
                      icon="solar:letter-linear"
                      className="text-primary"
                      height={18}
                    />
                    <span className="text-sm font-medium">{item.email}</span>
                  </div>
                </td>
                <td className="py-3 text-sm text-darklink">{item.createdAt}</td>
                <td className="py-3 text-sm">
                  <span className="flex items-center gap-1">
                    <Icon
                      icon="solar:inbox-linear"
                      height={16}
                      className="text-darklink"
                    />
                    {item.messagesCount}
                  </span>
                </td>
                <td className="py-3">
                  <span
                    className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                      item.status === "active"
                        ? "bg-lightsuccess text-success"
                        : "bg-lightwarning text-warning"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentEmails;
