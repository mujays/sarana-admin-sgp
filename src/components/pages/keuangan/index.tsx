"use client";

import BodyContent from "@/components/shared/layout/body-content";
import { getSessionKeuangan } from "@/lib/auth";
import { formatCurrency } from "@/lib/utils";
import TransactionService from "@/services/transaction/transaction.service";
import { useQuery } from "@tanstack/react-query";
import { ApexOptions } from "apexcharts";
import axios from "axios";
import dynamic from "next/dynamic";
import { useEffect } from "react";
import { FaSpinner } from "react-icons/fa6";
const Chart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
  loading: () => (
    <div className="flex justify-center items-center h-40">
      <FaSpinner className="animate-spin h-10 w-10" />
    </div>
  ),
});

function DashboardKeuangan() {
  const { data: client } = useQuery({
    queryKey: ["clientProfile"],
    queryFn: async () => {
      return await TransactionService.getProfile();
    },
  });

  const { data: totalTransaction } = useQuery({
    queryKey: ["totalTransaction"],
    queryFn: async () => {
      return await TransactionService.getCountNetPayment();
    },
  });

  const { data: totalTematik } = useQuery({
    queryKey: ["totalTematik"],
    queryFn: async () => {
      return await TransactionService.getCountTransaction("Tematik");
    },
  });

  const { data: totalLengkap } = useQuery({
    queryKey: ["totalLengkap"],
    queryFn: async () => {
      return await TransactionService.getCountTransaction("Lengkap");
    },
  });

  const { data: chartPayment } = useQuery({
    queryKey: ["chartPayment"],
    queryFn: async () => {
      return await TransactionService.getChartPayment();
    },
  });
  const { data: chartTransactionCount } = useQuery({
    queryKey: ["chartTransactionCount"],
    queryFn: async () => {
      return await TransactionService.getChartCountTransaction();
    },
  });

  const getTrx = async () => {
    const session = await getSessionKeuangan();
    const res = await axios.get("/api/finance/api/v1/transaction", {
      headers: {
        Authorization: "Bearer " + session?.data?.token,
      },
      params: {
        page: 1,
        page_size: 2,
        trans: ["program"],
      },
    });

    console.log({ res });
  };

  useEffect(() => {
    getTrx();
  }, []);

  const chartTransaction = {
    series: [
      {
        name: "Total Transaksi",
        data: chartPayment?.data ? chartPayment.data.value : [],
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
      colors: ["#10c2e6"],
      dataLabels: {
        enabled: true,
        formatter: function (val: any) {
          return formatCurrency(val);
        },
      },
      stroke: {
        curve: "smooth",
      },
      title: {
        text: "Pemasukan Bersih",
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
        categories: chartPayment?.data ? chartPayment.data.month : [],
        title: {
          text: "Month",
        },
      },
      yaxis: {
        min: 1,
        labels: {
          formatter: function (val: any) {
            return formatCurrency(val);
          },
        },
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
  const chartTransactionCountChart = {
    series: [
      {
        name: "Total Transaksi",
        data: chartTransactionCount?.data ? chartTransactionCount.data.value : [],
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
      colors: ["#10c2e6"],
      dataLabels: {
        enabled: true,
      },
      stroke: {
        curve: "smooth",
      },
      title: {
        text: "Total Pembelian",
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
        categories: chartTransactionCount?.data ? chartTransactionCount.data.month : [],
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
    <BodyContent title={client?.data.nama || "..."}>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-5">
        <div className="bg-background space-y-2 shadow flex flex-col p-3">
          <p className="font-medium text-[2rem]">{totalTransaction?.data ? formatCurrency(totalTransaction.data.total) : <FaSpinner className="animate-spin" />}</p>
          <p className="font-medium text-sm text-gray-400">Pemasukan Bersih</p>
        </div>
        <div className="bg-background space-y-2 shadow flex flex-col p-3">
          <p className="font-medium text-[2rem]">{totalTematik?.data ? totalTematik.data.total : <FaSpinner className="animate-spin" />}</p>
          <p className="font-medium text-gray-400 text-sm whitespace-nowrap">Pembelian Program Tematik</p>
        </div>
        <div className="bg-background space-y-2 shadow flex flex-col p-3">
          <p className="font-medium text-[2rem]">{totalLengkap?.data ? totalLengkap.data.total : <FaSpinner className="animate-spin" />}</p>
          <p className="font-medium text-gray-400 text-sm whitespace-nowrap">Pembelian Program Lengkap</p>
        </div>
      </div>
      <div className="flex flex-col gap-3 mb-4">
        <div className="bg-background p-2 rounded shadow flex-1">
          <Chart options={chartTransaction.options as ApexOptions} series={chartTransaction.series} width={"100%"} type="line" height={350} />
        </div>
        <div className="bg-background p-2 rounded shadow flex-1">
          <Chart options={chartTransactionCountChart.options as ApexOptions} series={chartTransactionCountChart.series} width={"100%"} type="line" height={350} />
        </div>
      </div>
    </BodyContent>
  );
}

export default DashboardKeuangan;
