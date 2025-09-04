import React from 'react';
import { Button } from '@/components/shadcn.ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/shadcn.ui/card';
import { DemoTask } from '../common/DemoTask';

export const DemoSection: React.FC<{ onTryNow: () => void }> = ({
  onTryNow,
}) => (
  <Card className="max-w-2xl mx-auto shadow-xl">
    <CardHeader>
      <CardTitle className="text-center">See It In Action</CardTitle>
    </CardHeader>
    <CardContent>
      <div className="space-y-3">
        <DemoTask completed={true} text="Morning workout" />
        <DemoTask completed={false} text="Review project proposal" />
        <DemoTask completed={false} text="Buy groceries" />
      </div>
      <div className="mt-6 text-center">
        <Button onClick={onTryNow}>Try It Now</Button>
      </div>
    </CardContent>
  </Card>
);
