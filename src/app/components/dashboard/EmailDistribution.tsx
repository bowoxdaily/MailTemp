"use client";
import React from "react";
import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const EmailDistribution = () => {
  const chartData = {
    series: [534, 243, 87],
    labels: ["Expired Emails", "Active Emails", "Blocked"],
  };

  const optionsPieChart: ApexOptions = {
    chart: {
      type: "donut",
      animations: { speed: 500 },
    },
    colors: ["var(--color-warning)", "var(--color-primary)", "var(--color-error)"],
    labels: chartData.labels,
    dataLabels: {
      enabled: true,
      style: {
        fontSize: '12px',
      },
    },
    legend: {
      show: true,
      position: 'bottom',
    },
    plotOptions: {
      pie: {
        donut: {
          size: '70%',
          labels: {
            show: true,
            name: {
              show: true,
              fontSize: '14px',
            },
            value: {
              show: true,
              fontSize: '20px',
              fontWeight: 600,
            },
            total: {
              show: true,
              label: 'Total',
              fontSize: '14px',
              formatter: function (w) {
                return w.globals.seriesTotals.reduce((a: number, b: number) => {
                  return a + b;
                }, 0);
              },
            },
          },
        },
      },
    },
    tooltip: { theme: "dark" },
  };

  return (
    <div className="rounded-xl shadow-xs bg-white dark:bg-darkgray p-6 relative w-full">
      <h5 className="card-title mb-4">Email Distribution</h5>
      <div className="flex justify-center">
        <Chart
          options={optionsPieChart}
          series={chartData.series}
          type="donut"
          height="300px"
          width="100%"
        />
      </div>
    </div>
  );
};

export default EmailDistribution;
