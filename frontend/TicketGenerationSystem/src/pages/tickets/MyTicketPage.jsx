import React, { useMemo, useState } from "react";
import styled from "styled-components";
import { Card, Empty, Typography } from "antd";
import { useQuery } from "@tanstack/react-query";
import { fetchMyTickets } from "../../api/tickets.api";
import { fetchLabels, fetchStatuses } from "../../api/master.api";
import TicketFilterBar from "../../components/tickets/TicketFilterBar";
import TicketsTable from "../../components/tickets/TicketsTable";
import { useDebounce } from "../../utils/useDebounce";
import dayjs from "dayjs";

const Wrapper = styled.div`
  min-height: 100vh;
  padding: 24px;
  background: linear-gradient(135deg, #f8f9fa, #ffffff);

  @media (max-width: 768px) {
    padding: 16px;
  }

  @media (max-width: 600px) {
    padding: 12px 8px;
  }
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

export default function MyTicketsPage() {
  // filters
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 450);

  const [statusId, setStatusId] = useState(undefined);
  const [labelId, setLabelId] = useState(undefined);
  const [dateRange, setDateRange] = useState(null);

  // pagination
  const [page, setPage] = useState(1);
  const pageSize = 10;

  // master data for dropdowns
  const { data: labels = [] } = useQuery({
    queryKey: ["labels"],
    queryFn: fetchLabels,
    staleTime: 60 * 1000,
  });

  const { data: statuses = [] } = useQuery({
    queryKey: ["statuses"],
    queryFn: fetchStatuses,
    staleTime: 60 * 1000,
  });

  // backend params must match controller
  const queryParams = useMemo(() => {
    const params = {
      page,
      size: pageSize,
      search: debouncedSearch || undefined,
      statusId: statusId || undefined,
      labelId: labelId || undefined,
    };

    if (dateRange && dateRange.length === 2) {
      params.createdFrom = dayjs(dateRange[0]).format("YYYY-MM-DD");
      params.createdTo = dayjs(dateRange[1]).format("YYYY-MM-DD");
    }

    return params;
  }, [page, pageSize, debouncedSearch, statusId, labelId, dateRange]);

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ["my-tickets", queryParams],
    queryFn: () => fetchMyTickets(queryParams),
    keepPreviousData: true,
  });

  const tickets = data?.items || [];
  const total = data?.total || 0;

  return (
    <Wrapper>
      <Container>
        <Card style={{ borderRadius: 16 }}>
          <Typography.Title level={3} style={{ marginTop: 0 }}>
            My Tickets
          </Typography.Title>

          <div style={{ marginBottom: 14 }}>
            <TicketFilterBar
              search={search}
              onSearchChange={(v) => {
                setSearch(v);
                setPage(1);
              }}
              statusId={statusId}
              onStatusChange={(v) => {
                setStatusId(v);
                setPage(1);
              }}
              labelId={labelId}
              onLabelChange={(v) => {
                setLabelId(v);
                setPage(1);
              }}
              dateRange={dateRange}
              onDateRangeChange={(v) => {
                setDateRange(v);
                setPage(1);
              }}
              labels={labels}
              statuses={statuses}
            />
          </div>

          {tickets.length === 0 && !isLoading ? (
            <Empty description="No assigned tickets found" />
          ) : (
            <TicketsTable
              tickets={tickets}
              loading={isLoading || isFetching}
              page={page}
              pageSize={pageSize}
              total={total}
              onPageChange={(p) => setPage(p)}
            />
          )}
        </Card>
      </Container>
    </Wrapper>
  );
}
