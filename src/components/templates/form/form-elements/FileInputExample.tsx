'use client';
import React from 'react';
import ComponentCard from '@/components/atoms/common/ComponentCard';
import FileInput from '../input/FileInput';
import Label from '../Label';

export default function FileInputExample() {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    console.log('Selected file:', event.target.files);
    const file = event.target.files?.[0];
    if (file) {
      console.log('Selected file:', file);
    } else {
      console.log('ga ada');
    }
  };

  return (
    <ComponentCard title="File Input">
      <div>
        <Label>Upload file</Label>
        <FileInput onChange={handleFileChange} className="custom-class" />
      </div>
    </ComponentCard>
  );
}
