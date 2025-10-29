import React, {ReactNode} from 'react';

// Props for Table
interface TableProps {
  children: ReactNode; // Table content (thead, tbody, etc.)
  className?: string; // Optional className for styling
}

// Props for TableHeader
interface TableHeaderProps {
  children: ReactNode; // Header row(s)
  className?: string; // Optional className for styling
}

// Props for TableBody
interface TableBodyProps {
  children: ReactNode; // Body row(s)
  className?: string; // Optional className for styling
}

// Props for TableRow
interface TableRowProps {
  children: ReactNode; // Cells (th or td)
  className?: string; // Optional className for styling
}

// Props for TableCell
interface TableCellProps {
  children: ReactNode; // Cell content
  isHeader?: boolean; // If true, renders as <th>, otherwise <td>
  className?: string; // Optional className for styling
  rowSpan?: number;
  colSpan?: number;
}

// Table Component
const Table: React.FC<TableProps> = ({children, className}) => {
  return <table className={`min-w-full  ${className}`}>{children}</table>;
};

// TableHeader Component
const TableHeader: React.FC<TableHeaderProps> = ({children, className}) => {
  return <thead className={className}>{children}</thead>;
};

// TableBody Component
const TableBody: React.FC<TableBodyProps> = ({children, className}) => {
  return <tbody className={className}>{children}</tbody>;
};

// TableRow Component
const TableRow: React.FC<TableRowProps> = ({children, className}) => {
  return <tr className={className}>{children}</tr>;
};

// TableCell Component
const TableCell: React.FC<TableCellProps> = ({
  children,
  isHeader = false,
  className,
  rowSpan = 0,
  colSpan = 0,
}) => {
  const CellTag = isHeader ? 'th' : 'td';

  if (rowSpan > 0 && colSpan > 0) {
    return (
      <CellTag rowSpan={rowSpan} colSpan={colSpan} className={` ${className}`}>
        {children}
      </CellTag>
    );
  } else if (colSpan > 0) {
    return (
      <CellTag colSpan={colSpan} className={` ${className}`}>
        {children}
      </CellTag>
    );
  } else if (rowSpan > 0) {
    return (
      <CellTag rowSpan={rowSpan} className={` ${className}`}>
        {children}
      </CellTag>
    );
  } else {
    return <CellTag className={` ${className}`}>{children}</CellTag>;
  }

  // return
};

export {Table, TableHeader, TableBody, TableRow, TableCell};
