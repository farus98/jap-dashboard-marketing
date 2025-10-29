'use client';

import {ApexOptions} from 'apexcharts';
import dynamic from 'next/dynamic';

import {
  Bar,
  BarChart,
  BarSeries,
  LinearXAxis,
  LinearYAxis,
  LinearYAxisTickSeries,
} from 'reaviz';

// Dynamically import the ReactApexChart component
const ReactApexChart = dynamic(() => import('react-apexcharts'), {
  ssr: false,
});

const CardStatisticChart: React.FC<any> = ({data}) => {
  // const options: any = {
  //   chart: {
  //     type: 'bar',
  //     // height: 150,
  //     toolbar: {
  //       show: false,
  //     },
  //   },
  //   plotOptions: {
  //     bar: {
  //       borderRadius: 4,
  //       borderRadiusApplication: 'end',
  //       horizontal: true,
  //     },
  //   },
  //   dataLabels: {
  //     enabled: false,
  //   },
  //   colors: ['#a6d0e8'],
  //   xaxis: {
  //     // categories: [
  //     //   'South Korea',
  //     //   'Canada',
  //     //   'United Kingdom',
  //     //   'Netherlands',
  //     //   'Italy',
  //     //   'France',
  //     //   'Japan',
  //     //   'United States',
  //     //   'China',
  //     //   'Germany',
  //     // ],
  //     categories: data.charts.jumlahProperty.map(dt => {
  //       if (dt.key === 'Puri Kembangan & Kebon Jeruk') {
  //         return ['Puri Kembangan', '& Kebon Jeruk'];
  //       } else if (dt.key === 'Pondok Indah, Blok M & Kebayoran') {
  //         return ['PIM, Blok M', '& Kebayoran'];
  //       } else if (dt.key === 'Depok, Tangerang & Bekasi') {
  //         return ['Depok Tangerang', 'Bekasi'];
  //       } else {
  //         return dt.key;
  //       }
  //     }),
  //   },
  // };
  // const series = [
  //   {
  //     name: 'Property',
  //     data: data.charts.jumlahProperty.map(dt => {
  //       return dt.data;
  //     }),
  //   },
  // ];

  const series = [
    {
      data: data.charts.jumlahProperty.map(dt => {
        return dt.data;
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
      categories: data.charts.jumlahProperty.map(dt => {
        if (dt.key === 'Puri Kembangan & Kebon Jeruk') {
          return ['Puri Kembangan', '& Kebon Jeruk'];
        } else if (dt.key === 'Pondok Indah, Blok M & Kebayoran') {
          return ['Pondok Indah Blok M', '& Kebayoran'];
        } else if (dt.key === 'Depok, Tangerang & Bekasi') {
          return ['Depok Tangerang', 'Bekasi'];
        } else {
          return dt.key;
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
  };
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-5 pt-5 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6 sm:pt-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
          Jumlah Property
        </h3>
      </div>

      <div className="max-w-full overflow-x-auto custom-scrollbar">
        <div className="-ml-5 min-w-[650px] min-h[800px] xl:min-w-full pl-2">
          <ReactApexChart
            options={options}
            series={series}
            type="bar"
            height={350}
            // height={600}
          />
        </div>
      </div>
    </div>
  );
};

export default CardStatisticChart;
