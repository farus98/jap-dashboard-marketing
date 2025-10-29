'use client';

import React, {useEffect, useState} from 'react';
import {PieArcLabel, PieArcSeries, PieChart} from 'reaviz';

import {Spin} from 'antd';

import {IDashboardHome} from '@/lib/commons/interfaces/home-dashboard.interface';
import {fetchApiDashboardHome} from '@/api/home-dashboard.api';

import CardStatisticChart from '@/components/organisms/CardStatistic';
import CardHasBeenUpdatedChart from '@/components/organisms/CardHasBeenUpdated';
import CardPieChartCondition from '@/components/organisms/CardPieChartCondition';
import PieChartLuasanA from '@/components/organisms/CardLuasan/LuasanA';
import PieChartLuasanB from '@/components/organisms/CardLuasan/LuasanB';
import PieChartLuasanC from '@/components/organisms/CardLuasan/LuasanC';
import PieChartLuasanD from '@/components/organisms/CardLuasan/LuasanD';

// export const metadata: Metadata = {
//   title: 'Dashboard JAP',
//   description: 'This is Next.js Home for TailAdmin Dashboard Template',
// };

export default function HomeDashboard() {
  const [homeData, setHomeData]: any = useState<IDashboardHome>();
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchApiDashboardHome()
      .then(res => {
        setHomeData(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.log('error data', err);
        setLoading(false);
      });
  }, []);

  if (isLoading) {
    return (
      <Spin spinning={isLoading} tip="Loading..." size="large">
        <div className="mt-200" />
      </Spin>
    );
  }

  return (
    <Spin spinning={isLoading} tip="Loading..." size="large">
      <div className="grid grid-cols-12 gap-4 md:gap-6">
        <div className="col-span-12 xl:col-span-12">
          <CardStatisticChart data={homeData} />
        </div>

        <div className="col-span-12 xl:col-span-12">
          <CardHasBeenUpdatedChart data={homeData} />
        </div>

        <div className="col-span-6 xl:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-5 pt-5 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6 sm:pt-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
                Total Data Yang Terupdated
              </h3>
            </div>

            <div className="max-w-full overflow-x-auto custom-scrollbar mt-5 mb-5">
              <div className="-ml-5 min-w-[300px] xl:min-w-full pl-2">
                <PieChart
                  height={400}
                  width={650}
                  data={[
                    // {
                    //   key: 'older than one month',
                    //   data: homeData.charts.pieCharts.statisctisUpdated
                    //     .olderOneMonth,
                    // },
                    {
                      key: `Last  Update ${
                        homeData.charts.pieCharts.statisctisUpdated.lastUpdate
                      } from ${
                        homeData.charts.pieCharts.statisctisUpdated.lastUpdate +
                        homeData.charts.pieCharts.statisctisUpdated
                          .olderOneMonth
                      }  data`,
                      data: homeData.charts.pieCharts.statisctisUpdated
                        .lastUpdate,
                    },
                  ]}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-6 xl:col-span-6">
          <CardPieChartCondition data={homeData} />
          {/* <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-5 pt-5 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6 sm:pt-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
                Total Data Condition
              </h3>
            </div>

            <div className="max-w-full overflow-x-auto custom-scrollbar mt-5 mb-5">
              <div className="-ml-5 min-w-[300px] xl:min-w-full pl-2">
                <PieChart
                  height={350}
                  width={550}
                  data={homeData.charts.pieCharts.units.map(dt => {
                    return {
                      key: dt.status,
                      data: dt.count,
                    };
                  })}
                />
              </div>
            </div>
          </div> */}
        </div>

        <div className="col-span-6 xl:col-span-6">
          <PieChartLuasanA data={homeData} />
        </div>

        <div className="col-span-6 xl:col-span-6">
          <PieChartLuasanB data={homeData} />
        </div>

        <div className="col-span-6 xl:col-span-6">
          <PieChartLuasanC data={homeData} />
        </div>

        <div className="col-span-6 xl:col-span-6">
          <PieChartLuasanD data={homeData} />
        </div>
      </div>
    </Spin>
  );
}
