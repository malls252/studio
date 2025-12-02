"use client";

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useSchedule } from '@/context/schedule-context';
import type { ScheduleItem } from '@/lib/types';
import { DaysOfWeek, Subjects } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  subject: z.string().min(2, {
    message: 'Subject must be at least 2 characters.',
  }),
  day: z.enum(DaysOfWeek),
  time: z.string().min(1, { message: 'Time is required.' }),
});

type ScheduleEditorProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  scheduleItem?: ScheduleItem | null;
};

export default function ScheduleEditor({
  isOpen,
  onOpenChange,
  scheduleItem,
}: ScheduleEditorProps) {
  const { addScheduleItem, updateScheduleItem } = useSchedule();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      subject: scheduleItem?.subject || '',
      day: scheduleItem?.day || 'Monday',
      time: scheduleItem?.time || '',
    },
  });

  useEffect(() => {
    if (isOpen) {
      form.reset({
        subject: scheduleItem?.subject || '',
        day: scheduleItem?.day || 'Monday',
        time: scheduleItem?.time || '',
      });
    }
  }, [isOpen, scheduleItem, form]);

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    try {
      if (scheduleItem) {
        updateScheduleItem({ ...scheduleItem, ...values });
        toast({ title: 'Success', description: 'Schedule item updated.' });
      } else {
        addScheduleItem(values);
        toast({ title: 'Success', description: 'Schedule item added.' });
      }
      onOpenChange(false);
      form.reset();
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not save the schedule item.',
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {scheduleItem ? 'Edit Schedule' : 'Add to Schedule'}
          </DialogTitle>
          <DialogDescription>
            {scheduleItem
              ? "Update your learning session's details."
              : 'Plan a new learning session for the week.'}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="subject"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Subject</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Mathematics" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="day"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Day of the week</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a day" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {DaysOfWeek.map((day) => (
                        <SelectItem key={day} value={day}>
                          {day}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="time"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Time</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., 9:00 AM - 11:00 AM" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit">Save changes</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
