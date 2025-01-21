"use client";
import CardArticleCms from "@/components/shared/card-article-cms";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/shared/carousel";

import BodyContent from "@/components/shared/layout/body-content";
import ArticleService from "@/services/article/article.service";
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

function CmsHome() {
  const {
    data: articlesPopuler,
    isLoading: isLoadingPopuler,
    isError: isErrorPopuler,
  } = useQuery({
    queryKey: ["articlesPopuler"],
    queryFn: async () => {
      return await ArticleService.getAll({
        order: "views",
        by: "desc",
        page: 1,
        page_size: 10,
      });
    },
  });

  const { data: articlesChart } = useQuery({
    queryKey: ["articlesChart"],
    queryFn: async () => {
      return await ArticleService.getChart();
    },
  });
  const { data: articles, isLoading: articleLoading } = useQuery({
    queryKey: ["articlesTotal"],
    queryFn: async () => {
      return await ArticleService.getTotal();
    },
  });

  const chart = {
    series: [
      {
        name: "View",
        data: articlesChart?.data ? articlesChart.data.value : [],
      },
    ],
    options: {
      chart: {
        height: 350,
        type: "line",
        zoom: {
          enabled: false,
        },
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        width: [5, 7, 5],
        curve: "straight",
        dashArray: [0, 8, 5],
      },
      title: {
        text: "Article View",
        align: "left",
      },
      legend: {
        tooltipHoverFormatter: function (val: any, opts: any) {
          return (
            val +
            " - <strong>" +
            opts.w.globals.series[opts.seriesIndex][opts.dataPointIndex] +
            "</strong>"
          );
        },
      },
      markers: {
        size: 0,
        hover: {
          sizeOffset: 6,
        },
      },
      xaxis: {
        categories: articlesChart?.data ? articlesChart.data.month : [],
      },
      tooltip: {
        y: [
          {
            title: {
              formatter: function (val: any) {
                return val;
              },
            },
          },
          {
            title: {
              formatter: function (val: any) {
                return val + " per session";
              },
            },
          },
          {
            title: {
              formatter: function (val: any) {
                return val;
              },
            },
          },
        ],
      },
      grid: {
        borderColor: "#f1f1f1",
      },
    },
  };

  return (
    <BodyContent title="CMS Home">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 mb-5">
        <div className="bg-background shadow flex flex-col justify-center items-center h-48">
          <p className="font-medium text-[3rem]">
            {!articleLoading ? (
              articles?.data.total
            ) : (
              <FaSpinner className="animate-spin" />
            )}
          </p>
          <p className="font-medium text-lg">Total Artikel</p>
        </div>
      </div>
      <div className="flex lg:flex-row gap-3 mb-4">
        <div className="bg-background p-2 rounded shadow flex-grow">
          <Chart
            options={chart.options as ApexOptions}
            width={"100%"}
            series={chart.series}
            type="line"
            height={350}
          />
        </div>
      </div>
      <div className="grid gap-3 grid-cols-1 lg:grid-cols-2">
        <div className="">
          {!isLoadingPopuler &&
          !isErrorPopuler &&
          articlesPopuler?.data.length ? (
            <Carousel className="h-full bg-background rounded-xl shadow px-20 py-10">
              <p className="text-xl font-medium mb-3">Populer Article</p>
              <CarouselContent>
                {articlesPopuler?.data.map((art) => (
                  <CarouselItem className="xl:basis-1/2" key={art.id}>
                    <CardArticleCms
                      data={art}
                      description={`${art.views} Views`}
                      title={art.title}
                      type="/"
                      src={art.url || "/images/no-thumbnail.png"}
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-5" />
              <CarouselNext className="right-5" />
            </Carousel>
          ) : (
            <div className="bg-background flex justify-center h-40 items-center">
              <FaSpinner className="animate-spin" />
            </div>
          )}
        </div>
      </div>
    </BodyContent>
  );
}

export default CmsHome;
