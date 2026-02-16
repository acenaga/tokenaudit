"use client";

import React, { useState, useMemo } from 'react';
import { AlertTriangle, Users, XCircle, Zap } from 'lucide-react';
import { StatCard } from './stat-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ConsultantProgress } from './consultant-progress';
import { consultantsData, countryData } from '@/lib/data';
import type { Consultant, ConsultantStatus } from '@/lib/data';
import { StatusBadge } from './status-badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Progress } from '@/components/ui/progress';

export default function AdminView() {
  const [selectedCountry, setSelectedCountry] = useState('all');
  const [selectedService, setSelectedService] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState<ConsultantStatus | 'all'>('all');
  const [detailCountry, setDetailCountry] = useState<string | null>(null);

  const filteredConsultants = useMemo(() => consultantsData.filter(c => {
    if (selectedCountry !== 'all' && c.country !== selectedCountry) return false;
    if (selectedService !== 'all' && c.service !== selectedService) return false;
    if (selectedStatus !== 'all' && c.status !== selectedStatus) return false;
    return true;
  }), [selectedCountry, selectedService, selectedStatus]);

  const topConsumers = useMemo(() => [...consultantsData].sort((a, b) => b.percent - a.percent).slice(0, 3), []);

  const countryConsumption = useMemo(() => {
    const consumption: Record<string, { total: number, count: number, color: string }> = {};
    countryData.forEach(c => {
      consumption[c.name] = { total: 0, count: 0, color: c.color };
    });
    consultantsData.forEach(c => {
      if (consumption[c.country]) {
        consumption[c.country].total += c.percent;
        consumption[c.country].count += 1;
      }
    });
    return Object.entries(consumption)
      .map(([name, data]) => ({
        name,
        value: data.count > 0 ? Math.round(data.total / data.count) : 0,
        color: data.color,
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 4);
  }, []);

  const serviceConsumptionByCountry = useMemo(() => {
    if (!detailCountry) return [];

    const countryConsultants = consultantsData.filter(c => c.country === detailCountry);
    const services: Record<string, { totalPercent: number, count: number, used: number, limit: number }> = {};
    
    countryConsultants.forEach(c => {
      if (!services[c.service]) {
        services[c.service] = { totalPercent: 0, count: 0, used: 0, limit: 0 };
      }
      services[c.service].totalPercent += c.percent;
      services[c.service].count += 1;
      services[c.service].used += c.used;
      services[c.service].limit += c.limit;
    });

    return Object.entries(services)
      .map(([name, data]) => ({
        name,
        avgPercent: data.count > 0 ? Math.round(data.totalPercent / data.count) : 0,
        totalUsed: data.used,
        totalLimit: data.limit,
        consultantCount: data.count
      }))
      .sort((a, b) => b.avgPercent - a.avgPercent);
  }, [detailCountry]);

  const statusCounts = useMemo(() => {
    return { normal: 144, warning: 4, blocked: 2 };
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Consultants" value="150" description="active this month" icon={Users} color="primary" />
        <StatCard title="Average Consumption" value="78%" description="of assigned quota" icon={Zap} color="primary" />
        <StatCard title="In Alert Zone" value="4" description="exceeded 80%" icon={AlertTriangle} color="warning" />
        <StatCard title="Blocked" value="2" description="pending requests: 2" icon={XCircle} color="danger" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader><CardTitle className="text-base">Distribution by Status</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2"><div className="w-3 h-3 rounded-full bg-emerald-500" /><span className="text-sm text-muted-foreground">Normal (&lt;80%)</span></div><span className="text-sm font-medium">{statusCounts.normal}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2"><div className="w-3 h-3 rounded-full bg-amber-500" /><span className="text-sm text-muted-foreground">Alert (80-99%)</span></div><span className="text-sm font-medium">{statusCounts.warning}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2"><div className="w-3 h-3 rounded-full bg-rose-500" /><span className="text-sm text-muted-foreground">Blocked (100%)</span></div><span className="text-sm font-medium">{statusCounts.blocked}</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Top Consumers this Month</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {topConsumers.map((c, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-medium text-muted-foreground">{i + 1}.</span><span className="text-sm text-muted-foreground">{c.name}</span>
                </div>
                <span className="text-sm font-medium">{c.percent}%</span>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Consumption by Country</CardTitle></CardHeader>
          <CardContent className="space-y-1">
            {countryConsumption.map((country, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-2 -mx-2 rounded-md cursor-pointer hover:bg-muted/50"
                onClick={() => setDetailCountry(country.name)}
              >
                <span className="text-sm text-muted-foreground">{country.name}</span>
                <div className="flex items-center space-x-2">
                  <div className="w-24 bg-muted rounded-full h-2"><div className="h-2 rounded-full" style={{ width: `${country.value}%`, backgroundColor: country.color }}/></div>
                  <span className="text-sm font-medium w-8 text-right">{country.value}%</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-4 flex flex-wrap items-center gap-4">
          <FilterSelect label="Country" value={selectedCountry} onValueChange={setSelectedCountry} items={[...new Set(consultantsData.map(c => c.country))]} />
          <FilterSelect label="Service" value={selectedService} onValueChange={setSelectedService} items={[...new Set(consultantsData.map(c => c.service))]} />
          <FilterSelect label="Status" value={selectedStatus} onValueChange={(v) => setSelectedStatus(v as ConsultantStatus | 'all')} items={['normal', 'warning', 'blocked']} itemLabels={{normal: 'Normal', warning: 'In Alert', blocked: 'Blocked'}} />
        </CardContent>
      </Card>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Consultant</TableHead>
              <TableHead className="hidden sm:table-cell">Country</TableHead>
              <TableHead className="hidden lg:table-cell">Service</TableHead>
              <TableHead>Consumption</TableHead>
              <TableHead>Status</TableHead>
              <TableHead><span className="sr-only">Actions</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredConsultants.map((consultant) => (
              <TableRow key={consultant.id}>
                <TableCell>
                  <div className="flex items-center space-x-3">
                    <Avatar><AvatarFallback>{consultant.name.split(' ').map(n => n[0]).join('')}</AvatarFallback></Avatar>
                    <span className="text-sm font-medium text-foreground">{consultant.name}</span>
                  </div>
                </TableCell>
                <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">{consultant.country}</TableCell>
                <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">{consultant.service}</TableCell>
                <TableCell>
                  <ConsultantProgress {...consultant} />
                </TableCell>
                <TableCell><StatusBadge status={consultant.status} /></TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm">Adjust Limit</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      <Dialog open={!!detailCountry} onOpenChange={(open) => !open && setDetailCountry(null)}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Consumption in {detailCountry}</DialogTitle>
            <DialogDescription>
              Consumption breakdown by service for consultants in {detailCountry}.
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4 space-y-4">
            {serviceConsumptionByCountry.length > 0 ? serviceConsumptionByCountry.map((service) => (
              <div key={service.name}>
                  <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-medium text-foreground">{service.name}</span>
                      <span className="text-xs text-muted-foreground">{service.consultantCount} consultant{service.consultantCount > 1 ? 's' : ''}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                      <Progress value={service.avgPercent} className="h-2" />
                      <span className="text-sm font-medium w-12 text-right">{service.avgPercent}%</span>
                  </div>
                   <div className="text-xs text-muted-foreground mt-1 text-right">
                      {(service.totalUsed / 1000).toFixed(0)}K / {(service.totalLimit / 1000).toFixed(0)}K tokens
                  </div>
              </div>
            )) : <p className="text-sm text-muted-foreground text-center py-4">No consultant data available for this country.</p>}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

const FilterSelect = ({ label, value, onValueChange, items, itemLabels }: { label: string; value: string; onValueChange: (value: string) => void; items: string[]; itemLabels?: Record<string, string> }) => (
  <div className="flex items-center space-x-2">
    <label className="text-sm font-medium text-muted-foreground">{label}:</label>
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger className="w-auto min-w-[120px]">
        <SelectValue placeholder="All" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">All</SelectItem>
        {items.map(item => (
          <SelectItem key={item} value={item}>{itemLabels?.[item] ?? item}</SelectItem>
        ))}
      </SelectContent>
    </Select>
  </div>
);

    