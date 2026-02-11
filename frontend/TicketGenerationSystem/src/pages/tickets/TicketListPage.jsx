import React, { useMemo, useState } from "react";
import styled from "styled-components";
import { Card, Empty, Typography, Button } from "antd";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";

import { fetchTickets } from "../../api/tickets.api";
import { fetchLabels, fetchStatuses } from "../../api/master.api";
import { useAuth } from "../../context/AuthContext";
import { useDebounce } from "../../utils/useDebounce";

import TicketFilterBar from "../../components/tickets/TicketFilterBar";
import TicketsTable from "../../components/tickets/TicketsTable";

const { Title } = Typography;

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

const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  gap: 12px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

export default function TicketListPage() {
  const navigate = useNavigate();
  const { role } = useAuth();
  const isAdmin = role === "ADMIN";

  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 450);

  const [statusId, setStatusId] = useState(undefined);
  const [labelId, setLabelId] = useState(undefined);
  const [dateRange, setDateRange] = useState(null);

  const [page, setPage] = useState(1);
  const pageSize = 10;

  const { data: labels = [] } = useQuery({
    queryKey: ["labels"],
    queryFn: fetchLabels,
  });

  const { data: statuses = [] } = useQuery({
    queryKey: ["statuses"],
    queryFn: fetchStatuses,
  });

  const queryParams = useMemo(() => {
    const params = {
      page: page - 1,
      size: pageSize,
      search: debouncedSearch || undefined,
      statusIds: statusId ? String(statusId) : undefined,
      labelIds: labelId ? String(labelId) : undefined,
      sortBy: "createdAt",
      sortDir: "desc",
    };

    if (dateRange && dateRange.length === 2) {
      params.createdFrom = dayjs(dateRange[0]).format("YYYY-MM-DD");
      params.createdTo = dayjs(dateRange[1]).format("YYYY-MM-DD");
    }

    return params;
  }, [page, pageSize, debouncedSearch, statusId, labelId, dateRange]);

  const {
    data: ticketsResponse,
    isLoading,
    isFetching,
  } = useQuery({
    queryKey: ["tickets", queryParams],
    queryFn: () => fetchTickets(queryParams),
    keepPreviousData: true,
  });

  const tickets = ticketsResponse?.items || [];
  const total = ticketsResponse?.total || 0;

  return (
    <Wrapper>
      <Container>
        <Card style={{ borderRadius: 16 }}>
          <PageHeader>
            <Title level={3} style={{ margin: 0 }}>
              Tickets
            </Title>

            {isAdmin && (
              <Button
                type="primary"
                size="large"
                onClick={() => navigate("/tickets/create")}
              >
                + Create Ticket
              </Button>
            )}
          </PageHeader>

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
            <Empty description="No tickets found" />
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
