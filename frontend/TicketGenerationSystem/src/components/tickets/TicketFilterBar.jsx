import React from "react";
import { DatePicker, Input, Select } from "antd";
import styled from "styled-components";

const Bar = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  align-items: center;

  @media (max-width: 1024px) {
    gap: 8px;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;

    > div,
    > input,
    .ant-select {
      width: 100% !important;
    }
  }
`;

const StyledInput = styled(Input.Search)`
  @media (max-width: 768px) {
    width: 100% !important;
  }
`;

const StyledSelect = styled(Select)`
  @media (max-width: 768px) {
    width: 100% !important;
  }
`;

const StyledDatePicker = styled(DatePicker.RangePicker)`
  @media (max-width: 768px) {
    width: 100% !important;
  }
`;

export default function TicketFiltersBar({
  search,
  onSearchChange,
  statusId,
  onStatusChange,
  labelId,
  onLabelChange,
  dateRange,
  onDateRangeChange,
  labels = [],
  statuses = [],
}) {
  return (
    <Bar>
      <StyledInput
        placeholder="Search by title..."
        style={{ width: 260 }}
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        allowClear
      />

      <StyledSelect
        placeholder="Filter by status"
        style={{ width: 220 }}
        value={statusId}
        onChange={onStatusChange}
        mode="multiple"
        allowClear
        options={statuses.map((s) => ({
          value: s.id,
          label: s.name,
        }))}
      />

      <StyledSelect
        placeholder="Filter by label"
        style={{ width: 220 }}
        value={labelId}
        onChange={onLabelChange}
        allowClear
        mode="multiple"
        options={labels.map((l) => ({
          value: l.id,
          label: l.name,
        }))}
      />

      <StyledDatePicker
        value={dateRange}
        onChange={onDateRangeChange}
        style={{ width: 280 }}
      />
    </Bar>
  );
}
