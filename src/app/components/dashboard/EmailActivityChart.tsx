"use client";
import React from "react";
import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts";

const Chart = dynamic(() => import("react-apexcharts"), { ssr: false });

const EmailActivityChart = () => {
  const chartData = {
    series: [
      {
        name: "Emails Created",
        data: [120, 145, 167, 189, 201, 234, 256]
      },
      {
        name: "Emails Received",
        data: [450, 523, 612, 701, 789, 856, 923]
      },
    ],
  };

  const optionsAreaChart: ApexOptions = {
    chart: {
      offsetX: 0,
      offsetY: 10,
      animations: { speed: 500 },
      toolbar: { show: false },
    },
    colors: ["var(--color-primary)", "var(--color-secondary)"],
    dataLabels: { enabled: false },
    grid: {
      show: true,
      borderColor: "#90A4AE50",
      xaxis: { lines: { show: true } },
      yaxis: { lines: { show: true } },
    },
    stroke: { curve: "smooth", width: 2 },
    xaxis: {
      categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    yaxis: {
      min: 0,
      tickAmount: 4
    },
    legend: {
      show: true,
      position: 'top',
      horizontalAlign: 'right',
    },
    tooltip: { theme: "dark" },
  };

  return (
    <div className="rounded-xl shadow-xs bg-white dark:bg-darkgray p-6 relative w-full">
      <h5 className="card-title mb-4">Email Activity (Last 7 Days)</h5>
      <div className="-ms-4 -me-3">
        <Chart
          options={optionsAreaChart}
          series={chartData.series}
          type="area"
          height="315px"
          width="100%"
        />
      </div>
    </div>
  );
};

export default EmailActivityChart;
