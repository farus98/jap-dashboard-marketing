'use client';

import {ApexOptions} from 'apexcharts';
import dynamic from 'next/dynamic';

// Dynamically import the ReactApexChart component
const ReactApexChart = dynamic(() => import('react-apexcharts'), {
  ssr: false,
});

const PieChartLuasanA: React.FC<any> = ({data}) => {
  const label = data.charts.pieCharts.luasan.a.map(dt => {
    return dt.location;
  });

  const series = data.charts.pieCharts.luasan.b.map(dt => {
    return dt.count;
  });

  const options: ApexOptions = {
    chart: {
      type: 'pie',
      fontFamily: ' sans-serif',
    },
    dataLabels: {
      enabled: true,
      style: {
        colors: ['#fff'], // Warna putih (ganti "#fff" dengan "#000" untuk hitam)
        fontSize: '13px', // Ukuran font diperbesar
        fontWeight: 'normal', // Pastikan tidak bold,
        fontFamily: 'Arial',
      },
      background: {
        dropShadow: {
          enabled: false,
        },
      },
    },
    labels: label,
    colors: [
      '#b9fce9',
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
      '#ffffd0',
      '#d1d079',
      '#f4dbc3',
      '#aa86e8',
      '#dbd6e3',
    ],
    responsive: [
      {
        breakpoint: 480,
        options: {
          chart: {
            width: 300,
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
          // labels: {
          //   show: false,
          //   name: {
          //     show: true,
          //     fontSize: '22px',
          //     fontFamily: 'Helvetica, Arial, sans-serif',
          //     fontWeight: 600,
          //     color: undefined,
          //     offsetY: 0,
          //     formatter: function (val) {
          //       return val;
          //     },
          //   },
          //   value: {
          //     show: true,
          //     fontSize: '16px',
          //     fontFamily: 'Helvetica, Arial, sans-serif',
          //     fontWeight: 400,
          //     color: undefined,
          //     offsetY: 16,
          //     formatter: function (val) {
          //       return val;
          //     },
          //   },
          //   total: {
          //     show: false,
          //     showAlways: false,
          //     label: 'Total',
          //     fontSize: '22px',
          //     fontFamily: 'Helvetica, Arial, sans-serif',
          //     fontWeight: 600,
          //     color: '#373d3f',
          //     formatter: function (w) {
          //       return w.globals.seriesTotals.reduce((a, b) => {
          //         return a + b;
          //       }, 0);
          //     },
          //   },
          // },
        },
      },
    },
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-5 pt-5 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6 sm:pt-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
          Luasan Under 200
        </h3>
      </div>

      <div className="max-w-full overflow-x-auto custom-scrollbar mt-5 mb-5">
        <div className="-ml-5 min-w-[650px] xl:min-w-full pl-2">
          <ReactApexChart
            options={options}
            series={series}
            type="pie"
            height={450}
          />
        </div>
      </div>
    </div>
  );
};

export default PieChartLuasanA;
