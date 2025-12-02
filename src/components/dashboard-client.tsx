"use client";

import { useState } from 'react';
import { useAuth } from '@/context/auth-context';
import { useSchedule } from '@/context/schedule-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlusCircle, Edit, Trash2, MoreVertical, Book } from 'lucide-react';
import type { ScheduleItem, DayOfWeek } from '@/lib/types';
import { DaysOfWeek } from '@/lib/types';
import ScheduleEditor from './schedule-editor';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Skeleton } from './ui/skeleton';

export default function DashboardClient() {
  const { user } = useAuth();
  const { schedule, deleteScheduleItem, loading } = useSchedule();
  const [isEditorOpen, setEditorOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ScheduleItem | null>(null);

  const handleAddNew = () => {
    setEditingItem(null);
    setEditorOpen(true);
  };

  const handleEdit = (item: ScheduleItem) => {
    setEditingItem(item);
    setEditorOpen(true);
  };

  const handleDelete = (id: string) => {
    deleteScheduleItem(id);
  };

  const getItemsForDay = (day: DayOfWeek) => {
    return schedule
      .filter((item) => item.day === day)
      .sort((a, b) => a.time.localeCompare(b.time));
  };

  if (loading) {
    return (
      <div className="container mx-auto p-4 md:p-8">
        <Skeleton className="h-10 w-1/3 mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7 gap-6">
          {DaysOfWeek.map((day) => (
            <Card key={day}>
              <CardHeader>
                <Skeleton className="h-6 w-1/2" />
              </CardHeader>
              <CardContent className="space-y-4">
                <Skeleton className="h-20 w-full" />
                <Skeleton className="h-20 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight font-headline">
            Welcome back, {user?.displayName?.split(' ')[0]}!
          </h2>
          <p className="text-muted-foreground">
            Here's your study schedule for the week.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button onClick={handleAddNew}>
            <PlusCircle className="mr-2 h-4 w-4" /> Add to Schedule
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
        {DaysOfWeek.map((day) => (
          <div key={day} className="flex flex-col gap-4">
            <h3 className="text-lg font-semibold text-center">{day}</h3>
            <div className="bg-muted/50 rounded-lg p-2 min-h-[200px] space-y-2">
              {getItemsForDay(day).map((item) => (
                <Card
                  key={item.id}
                  className="bg-card hover:shadow-md transition-shadow"
                >
                  <CardContent className="p-3">
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <p className="font-semibold text-sm text-primary">
                          {item.subject}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {item.time}
                        </p>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-7 w-7">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuItem onClick={() => handleEdit(item)}>
                            <Edit className="mr-2 h-4 w-4" /> Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => handleDelete(item.id)}
                            className="text-destructive"
                          >
                            <Trash2 className="mr-2 h-4 w-4" /> Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </CardContent>
                </Card>
              ))}
              {getItemsForDay(day).length === 0 && (
                <div className="text-center text-sm text-muted-foreground pt-8">
                  <p>No sessions planned.</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <ScheduleEditor
        isOpen={isEditorOpen}
        onOpenChange={setEditorOpen}
        scheduleItem={editingItem}
      />
    </div>
  );
}
