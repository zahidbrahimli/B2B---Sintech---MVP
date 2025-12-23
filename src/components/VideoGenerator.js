import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

const VideoGenerator = () => {
  return (
    <Card className="mt-8">
      <CardHeader>
        <CardTitle>AI Video Generation</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-center py-16">
          <p className="text-2xl font-bold text-muted-foreground">Coming Soon!</p>
          <p className="mt-2 text-muted-foreground">This feature is under development.</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default VideoGenerator;
