"use client";

import BodyContent from "@/components/shared/layout/body-content";
import ProgramService from "@/services/program/program.service";
import { useQuery } from "@tanstack/react-query";
import { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";
import { FaSpinner } from "react-icons/fa";

const Chart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
  loading: () => (
    <div className="flex justify-center items-center h-40">
      <FaSpinner className="animate-spin h-10 w-10" />
    </div>
  ),
});

function ProgramPage() {
  const { data: programTotal, isLoading: programLoading } = useQuery({
    queryKey: ["programTotal"],
    queryFn: async () => {
      return await ProgramService.getTotal({});
    },
  });

  const { data: programChartTematik } = useQuery({
    queryKey: ["programChart"],
    queryFn: async () => {
      return await ProgramService.getChart({
        tipe: "Tematik",
      });
    },
  });

  const { data: programChartFull } = useQuery({
    queryKey: ["programChartFull"],
    queryFn: async () => {
      return await ProgramService.getChart({
        tipe: "Lengkap",
      });
    },
  });

  const chartProgram = {
    series: [
      {
        name: "Tematik",
        data: programChartTematik?.data ? programChartTematik.data.value : [],
      },
      {
        name: "Lengkap",
        data: programChartFull?.data ? programChartFull.data.value : [],
      },
    ],
    options: {
      chart: {
        height: 350,
        type: "line",
        dropShadow: {
          enabled: true,
          color: "#000",
          top: 18,
          left: 7,
          blur: 10,
          opacity: 0.2,
        },
        zoom: {
          enabled: false,
        },
        toolbar: {
          show: false,
        },
      },
      colors: ["#e6ad10", "#10c2e6"],
      dataLabels: {
        enabled: true,
      },
      stroke: {
        curve: "smooth",
      },
      title: {
        text: "Program",
        align: "left",
      },
      grid: {
        borderColor: "#e7e7e7",
        row: {
          colors: ["#f3f3f3", "transparent"],
          opacity: 0.5,
        },
      },
      markers: {
        size: 1,
      },
      xaxis: {
        categories: programChartTematik?.data ? programChartTematik.data.month : [],
        title: {
          text: "Month",
        },
      },
      yaxis: {
        min: 1,
      },
      legend: {
        position: "top",
        horizontalAlign: "right",
        floating: true,
        offsetY: -25,
        offsetX: -5,
      },
    },
  };

  return (
    <BodyContent title="Program Dashboard">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-5">
        <div className="bg-background space-y-2 shadow flex flex-col justify-center items-center h-48">
          <p className="font-medium text-[3rem]">{!programLoading ? programTotal?.data.total : <FaSpinner className="animate-spin" />}</p>
          <p className="font-medium text-lg">Total Program</p>
        </div>
      </div>
      <div className="flex lg:flex-row gap-3 mb-4">
        <div className="bg-background p-2 rounded shadow flex-1">
          <Chart options={chartProgram.options as ApexOptions} series={chartProgram.series} width={"100%"} type="line" height={350} />
        </div>
      </div>
    </BodyContent>
  );
}

export default ProgramPage;
