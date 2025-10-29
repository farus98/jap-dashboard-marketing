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

const CardHasBeenUpdatedChart: React.FC<any> = ({data}) => {
  const series = [
    {
      data: data.charts.hasBeenUpdated.map(dt => {
        return dt.count;
      }),
    },
  ];

  const options: ApexOptions = {
    chart: {
      height: 350,
      type: 'bar',
      fontFamily: 'Outfit, sans-serif',
      toolbar: {
        show: false,
      },
    },
    colors: [
      '#a6d0e8',
      '#F8CDCA',
      '#a6d0e8',
      '#abdbe3',
      '#eaa763',
      '#eeeee4',
      '#1680b4',
      '#92dce7',
      '#ecd4f9',
      '#527ed5',
      '#7d9ee0',
      '#93afe5',
      '#a9eab5',
      '#d1f3d7',
      '#f0fbf2',
      '#ecb2d2',
      '#fbf0f6',
      '#ff7380',
      '#d1d079',
      '#f4dbc3',
      '#aa86e8',
      '#dbd6e3',
      '#b9fce9',
      '#a6d0e8',
    ],
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '45%',
        borderRadius: 5,
        borderRadiusApplication: 'end',
        distributed: true,
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: true,
      width: 4,
      colors: ['transparent'],
    },
    xaxis: {
      categories: data.charts.hasBeenUpdated.map(dt => {
        if (dt.location === 'Puri Kembangan & Kebon Jeruk') {
          return ['Puri Kembangan', '& Kebon Jeruk'];
        } else if (dt.location === 'Pondok Indah, Blok M & Kebayoran') {
          return ['Pondok Indah Blok M', '& Kebayoran'];
        } else if (dt.location === 'Depok, Tangerang & Bekasi') {
          return ['Depok Tangerang', 'Bekasi'];
        } else {
          return dt.location;
        }
      }),
      labels: {
        style: {
          // colors: colors,
          fontSize: '12px',
        },
      },
    },
    legend: {
      show: false,
    },

    //   title: {
    //     text: undefined,
    //   },
    // },
    // grid: {
    //   yaxis: {
    //     lines: {
    //       show: true,
    //     },
    //   },
    // },
    // fill: {
    //   opacity: 1,
    // },
    // tooltip: {
    //   x: {
    //     show: false,
    //   },
    //   y: {
    //     formatter: (val: number) => `${val}`,
    //   },
    // },
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-5 pt-10 pb-10 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6 sm:pt-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
          Total Property Updated
        </h3>
      </div>

      <div className="max-w-full overflow-x-auto custom-scrollbar">
        <div className="-ml-5 min-w-[650px] xl:min-w-full pl-2 pb-200">
          <ReactApexChart
            options={options}
            series={series}
            type="bar"
            height={350}
          />
        </div>
      </div>
    </div>
  );
};

export default CardHasBeenUpdatedChart;
