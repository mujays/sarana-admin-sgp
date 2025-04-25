"use client";
import BodyContent from "@/components/shared/layout/body-content";
import RoleService from "@/services/role/role.service";
import UserService from "@/services/user/user.service";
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

function Core() {
  const { data: roles, isLoading: rolesLoading } = useQuery({
    queryKey: ["rolesTotal"],
    queryFn: async () => {
      return await RoleService.getTotal();
    },
  });
  const { data: users, isLoading: usersLoading } = useQuery({
    queryKey: ["usersTotal"],
    queryFn: async () => {
      return await UserService.getTotalUser({
        total_only: true,
      });
    },
  });

  const { data: teachers, isLoading: teachersLoading } = useQuery({
    queryKey: ["teachersTotal"],
    queryFn: async () => {
      return await UserService.getTotalTeacher({
        total_only: true,
      });
    },
  });
  const { data: students, isLoading: studentsLoading } = useQuery({
    queryKey: ["studentsTotal"],
    queryFn: async () => {
      return await UserService.getTotalStudent({
        total_only: true,
      });
    },
  });

  const { data: teachersActive } = useQuery({
    queryKey: ["teachersActiveTotal"],
    queryFn: async () => {
      return await UserService.getTotalTeacher({
        total_only: true,
        status: "aktif",
      });
    },
  });

  const { data: teachersInactive } = useQuery({
    queryKey: ["teachersInactiveTotal"],
    queryFn: async () => {
      return await UserService.getTotalTeacher({
        total_only: true,
        status: "nonaktif",
      });
    },
  });
  const { data: studentsActive } = useQuery({
    queryKey: ["studentsActiveTotal"],
    queryFn: async () => {
      return await UserService.getTotalStudent({
        total_only: true,
        status: "aktif",
      });
    },
  });
  const { data: studentsInactive } = useQuery({
    queryKey: ["studentsInactiveTotal"],
    queryFn: async () => {
      return await UserService.getTotalStudent({
        total_only: true,
        status: "nonaktif",
      });
    },
  });

  const { data: countTeacherChart } = useQuery({
    queryKey: ["countTeacherChart"],
    queryFn: async () => {
      return await UserService.getChartTeacher({
        chart: true,
        year: new Date().getFullYear(),
      });
    },
  });

  const { data: countStudentChart, isLoading: countStudentChartLoading } =
    useQuery({
      queryKey: ["countStudentChart"],
      queryFn: async () => {
        return await UserService.getChartStudent({
          chart: true,
          year: new Date().getFullYear(),
        });
      },
    });

  const {
    data: countActiveTeacherChart,
    isLoading: countActiveTeacherChartLoading,
  } = useQuery({
    queryKey: ["countActiveTeacherChart"],
    queryFn: async () => {
      return await UserService.getChartTeacher({
        status: "aktif",
        chart: true,
        year: new Date().getFullYear(),
      });
    },
  });

  const {
    data: countActiveStudentChart,
    isLoading: countActiveStudentChartLoading,
  } = useQuery({
    queryKey: ["countActiveStudentChart"],
    queryFn: async () => {
      return await UserService.getChartStudent({
        status: "aktif",
        chart: true,
        year: new Date().getFullYear(),
      });
    },
  });

  const {
    data: countInactiveTeacherChart,
    isLoading: countInactiveTeacherChartLoading,
  } = useQuery({
    queryKey: ["countInactiveTeacherChart"],
    queryFn: async () => {
      return await UserService.getChartTeacher({
        status: "nonaktif",
        chart: true,
        year: new Date().getFullYear(),
      });
    },
  });

  const {
    data: countInactiveStudentChart,
    isLoading: countInactiveStudentChartLoading,
  } = useQuery({
    queryKey: ["countInactiveStudentChart"],
    queryFn: async () => {
      return await UserService.getChartStudent({
        status: "nonaktif",
        chart: true,
        year: new Date().getFullYear(),
      });
    },
  });

  const chartTeacherStudent = {
    series: [
      {
        name: "Fasilitator",
        data: countTeacherChart?.data ? countTeacherChart.data.value : [],
      },
      {
        name: "Murid",
        data: countStudentChart?.data ? countStudentChart.data.value : [],
      },
    ],
    options: {
      chart: {
        type: "bar",
        height: 350,
      },
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: "55%",
          endingShape: "rounded",
        },
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        show: true,
        width: 2,
        colors: ["transparent"],
      },
      xaxis: {
        categories: countTeacherChart?.data ? countTeacherChart.data.month : [],
      },

      fill: {
        opacity: 1,
      },
      tooltip: {
        y: {
          formatter: function (val: any) {
            return val;
          },
        },
      },
    },
  };

  const chartActiveInactiveStudent = {
    series: [
      {
        name: "Aktif",
        data: countActiveStudentChart?.data
          ? countActiveStudentChart.data.value
          : [],
      },
      {
        name: "Tidak Aktif",
        data: countInactiveStudentChart?.data
          ? countInactiveStudentChart.data.value
          : [],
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
      colors: ["#65fc6f", "#fc6d65"],
      dataLabels: {
        enabled: true,
      },
      stroke: {
        curve: "smooth",
      },
      title: {
        text: "Murid",
        align: "left",
      },
      grid: {
        borderColor: "#e7e7e7",
        row: {
          colors: ["#f3f3f3", "transparent"], // takes an array which will be repeated on columns
          opacity: 0.5,
        },
      },
      markers: {
        size: 1,
      },
      xaxis: {
        categories: countActiveStudentChart?.data
          ? countActiveStudentChart.data.month
          : [],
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

  const chartActiveInactiveTeacher = {
    series: [
      {
        name: "Aktif",
        data: countActiveTeacherChart?.data
          ? countActiveTeacherChart.data.value
          : [],
      },
      {
        name: "Tidak Aktif",
        data: countInactiveTeacherChart?.data
          ? countInactiveTeacherChart.data.value
          : [],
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
      colors: ["#65fc6f", "#fc6d65"],
      dataLabels: {
        enabled: true,
      },
      stroke: {
        curve: "smooth",
      },
      title: {
        text: "Fasilitator",
        align: "left",
      },
      grid: {
        borderColor: "#e7e7e7",
        row: {
          colors: ["#f3f3f3", "transparent"], // takes an array which will be repeated on columns
          opacity: 0.5,
        },
      },
      markers: {
        size: 1,
      },
      xaxis: {
        categories: countActiveTeacherChart?.data
          ? countActiveTeacherChart.data.month
          : [],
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

  const pieActiveInactiveStudent = {
    series: [
      studentsActive?.data.total || 0,
      studentsInactive?.data.total || 0,
    ],
    options: {
      chart: {
        type: "donut",
      },
      labels: ["Aktif", "Tidak Aktif"],
      colors: ["#6597fc", "#fc6d65"],
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 200,
            },
            legend: {
              position: "bottom",
            },
          },
        },
      ],
    },
  };

  const pieActiveInactiveTeacher = {
    series: [
      teachersActive?.data.total || 0,
      teachersInactive?.data.total || 0,
    ],
    options: {
      chart: {
        type: "donut",
      },
      labels: ["Aktif", "Tidak Aktif"],
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 200,
            },
            legend: {
              position: "bottom",
            },
          },
        },
      ],
      colors: ["#6597fc", "#fc6d65"],
    },
  };

  return (
    <BodyContent title="Core Apps Dashboard">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-5">
        <div className="bg-background space-y-2 shadow flex flex-col justify-center items-center h-48">
          <p className="font-medium text-[3rem]">
            {!usersLoading ? (
              users?.data.total
            ) : (
              <FaSpinner className="animate-spin" />
            )}
          </p>
          <p className="font-medium text-lg">Total User</p>
        </div>
        <div className="bg-background space-y-2 shadow flex flex-col justify-center items-center h-48">
          <p className="font-medium text-[3rem]">
            {!rolesLoading ? (
              roles?.data.total
            ) : (
              <FaSpinner className="animate-spin" />
            )}
          </p>
          <p className="font-medium text-lg">Total Role</p>
        </div>
        <div className="bg-background space-y-2 shadow flex flex-col justify-center items-center h-48">
          <p className="font-medium text-[3rem]">
            {!teachersLoading ? (
              teachers?.data.total
            ) : (
              <FaSpinner className="animate-spin" />
            )}
          </p>
          <p className="font-medium text-lg">Total Fasilitator</p>
        </div>
        <div className="bg-background space-y-2 shadow flex flex-col justify-center items-center h-48">
          <p className="font-medium text-[3rem]">
            {!studentsLoading ? (
              students?.data.total
            ) : (
              <FaSpinner className="animate-spin" />
            )}
          </p>
          <p className="font-medium text-lg">Total Murid</p>
        </div>
      </div>
      <div className="flex lg:flex-row gap-3 mb-4">
        <div className="bg-background p-2 rounded shadow flex-grow">
          <Chart
            options={chartTeacherStudent.options as ApexOptions}
            series={chartTeacherStudent.series}
            type="bar"
            width={"100%"}
            height={350}
          />
        </div>
      </div>
      <div className="flex flex-col lg:flex-row gap-3 mb-4">
        <div className="bg-background p-2 rounded shadow flex-1">
          <Chart
            options={chartActiveInactiveStudent.options as ApexOptions}
            series={chartActiveInactiveStudent.series}
            width={"100%"}
            type="line"
            height={350}
          />
        </div>
        <div className="bg-background p-2 rounded shadow flex-1">
          <Chart
            options={chartActiveInactiveTeacher.options as ApexOptions}
            series={chartActiveInactiveTeacher.series}
            width={"100%"}
            type="line"
            height={350}
          />
        </div>
      </div>
      <div className="flex flex-col lg:flex-row gap-3 mb-4">
        <div className="bg-background p-3 rounded shadow flex-1">
          <span className="font-medium">Murid</span>
          <Chart
            options={pieActiveInactiveStudent.options as ApexOptions}
            series={pieActiveInactiveStudent.series}
            type="donut"
            width={"100%"}
            height={350}
          />
        </div>
        <div className="bg-background p-3 rounded shadow flex-1">
          <span className="font-medium">Fasilitator</span>
          <Chart
            options={pieActiveInactiveTeacher.options as ApexOptions}
            series={pieActiveInactiveTeacher.series}
            type="donut"
            width={"100%"}
            height={350}
          />
        </div>
      </div>
    </BodyContent>
  );
}

export default Core;
