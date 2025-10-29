'use client';

import {ApexOptions} from 'apexcharts';
import dynamic from 'next/dynamic';
import '@ant-design/v5-patch-for-react-19';
import {Spin} from 'antd';
import useSWR from 'swr';

import {fetcher} from '@/lib/utils/fetcher';

// Dynamically import the ReactApexChart component
const ReactApexChart = dynamic(() => import('react-apexcharts'), {
  ssr: false,
});

const CardChartNew = () => {
  const {data, error, isLoading} = useSWR('api/charts/pie-chart', fetcher);

  if (isLoading) {
    return (
      <Spin spinning={isLoading} tip="Loading..." size="large">
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-5 pt-5 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6 sm:pt-6" />
      </Spin>
    );
  }

  const options: ApexOptions = {
    chart: {
      type: 'pie',
      fontFamily: ' sans-serif',
    },
    dataLabels: {
      enabled: true,
      style: {
        colors: ['#fff'], // Warna putih (ganti "#fff" dengan "#000" untuk hitam)
        fontSize: '20px', // Ukuran font diperbesar
        fontWeight: 'normal', // Pastikan tidak bold
      },
    },
    labels: ['Furnished', 'Bare', 'Partisi'],
    colors: ['#b9fce9', '#F8CDCA', '#a6d0e8'],
    responsive: [
      {
        breakpoint: 480,
        options: {
          chart: {
            width: 200,
          },
          legend: {
            position: 'bottom',
          },
        },
      },
    ],
    plotOptions: {
      pie: {
        startAngle: 0,
        endAngle: 360,
        expandOnClick: true,
        offsetX: 0,
        offsetY: 0,
        customScale: 1,
        dataLabels: {
          offset: 0,
          minAngleToShowLabel: 10,
        },
        donut: {
          size: '100%',
          background: 'transparent',
          labels: {
            show: false,
            name: {
              show: true,
              fontSize: '22px',
              fontFamily: 'Helvetica, Arial, sans-serif',
              fontWeight: 600,
              color: undefined,
              offsetY: 0,
              formatter: function (val) {
                return val;
              },
            },
            value: {
              show: true,
              fontSize: '16px',
              fontFamily: 'Helvetica, Arial, sans-serif',
              fontWeight: 400,
              color: undefined,
              offsetY: 16,
              formatter: function (val) {
                return val;
              },
            },
            total: {
              show: false,
              showAlways: false,
              label: 'Total',
              fontSize: '22px',
              fontFamily: 'Helvetica, Arial, sans-serif',
              fontWeight: 600,
              color: '#373d3f',
              formatter: function (w) {
                return w.globals.seriesTotals.reduce((a, b) => {
                  return a + b;
                }, 0);
              },
            },
          },
        },
      },
    },
  };

  const series = [13, 13, 12];

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-5 pt-5 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6 sm:pt-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
          Total Data Condition
        </h3>
      </div>

      <div className="max-w-full overflow-x-auto custom-scrollbar mt-5 mb-5">
        <div className="-ml-5 min-w-[650px] xl:min-w-full pl-2">
          <ReactApexChart
            options={options}
            series={series}
            type="pie"
            height={350}
          />
          <ReactApexChart
            options={options}
            series={series}
            type="pie"
            height={350}
          />
          <ReactApexChart
            options={options}
            series={series}
            type="pie"
            height={350}
          />
          <ReactApexChart
            options={options}
            series={series}
            type="pie"
            height={350}
          />
        </div>
      </div>
    </div>
  );
};

export default CardChartNew;
