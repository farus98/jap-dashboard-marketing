import LineChartOne from '@/components/moleculs/charts/line/LineChartOne';
import ComponentCard from '@/components/atoms/common/ComponentCard';
import PageBreadcrumb from '@/components/atoms/common/PageBreadCrumb';
import {Metadata} from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Next.js Line Chart | TailAdmin - Next.js Dashboard Template',
  description:
    'This is Next.js Line Chart page for TailAdmin - Next.js Tailwind CSS Admin Dashboard Template',
};
export default function LineChart() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Line Chart" />
      <div className="space-y-6">
        <ComponentCard title="Line Chart 1">
          <LineChartOne />
        </ComponentCard>
      </div>
    </div>
  );
}
