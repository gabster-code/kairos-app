import { type HTMLAttributes, type TdHTMLAttributes, type ThHTMLAttributes, forwardRef } from "react";

export const Table = forwardRef<
  HTMLTableElement,
  HTMLAttributes<HTMLTableElement>
>(({ className = "", ...props }, ref) => (
  <div className="overflow-x-auto">
    <table
      ref={ref}
      className={`w-full text-sm ${className}`}
      {...props}
    />
  </div>
));

Table.displayName = "Table";

export const TableHead = forwardRef<
  HTMLTableSectionElement,
  HTMLAttributes<HTMLTableSectionElement>
>(({ className = "", ...props }, ref) => (
  <thead
    ref={ref}
    className={`border-b border-line ${className}`}
    {...props}
  />
));

TableHead.displayName = "TableHead";

export const TableBody = forwardRef<
  HTMLTableSectionElement,
  HTMLAttributes<HTMLTableSectionElement>
>(({ className = "", ...props }, ref) => (
  <tbody ref={ref} className={className} {...props} />
));

TableBody.displayName = "TableBody";

export const TableRow = forwardRef<
  HTMLTableRowElement,
  HTMLAttributes<HTMLTableRowElement>
>(({ className = "", ...props }, ref) => (
  <tr
    ref={ref}
    className={`border-b border-line/50 hover:bg-panel-hi/50 transition-colors ${className}`}
    {...props}
  />
));

TableRow.displayName = "TableRow";

export const TableHeader = forwardRef<HTMLTableCellElement, ThHTMLAttributes<HTMLTableCellElement>>(
  ({ className = "", ...props }, ref) => (
    <th
      ref={ref}
      className={`text-left text-xs font-mono text-ink-dim uppercase tracking-wider py-3 px-4 ${className}`}
      {...props}
    />
  )
);

TableHeader.displayName = "TableHeader";

export const TableCell = forwardRef<HTMLTableCellElement, TdHTMLAttributes<HTMLTableCellElement>>(
  ({ className = "", ...props }, ref) => (
    <td
      ref={ref}
      className={`py-3 px-4 text-ink ${className}`}
      {...props}
    />
  )
);

TableCell.displayName = "TableCell";
