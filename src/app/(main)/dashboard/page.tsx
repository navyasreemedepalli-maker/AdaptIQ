import { PageHeader } from "@/components/page-header";
import { StatCard } from "@/components/dashboard/stat-card";
import { BookOpen, Target, Clock, BarChart2 } from "lucide-react";
import PerformanceChart from "@/components/dashboard/performance-chart";
import { RecommendationsCard } from "@/components/dashboard/recommendations-card";
import { BadgesCard } from "@/components/dashboard/badges-card";
import { mockTopicPerformance, mockQuizResults, mockUser } from "@/lib/placeholder-data";

export default function DashboardPage() {

  const totalQuizzes = mockQuizResults.length;
  const totalScore = mockQuizResults.reduce((sum, r) => sum + r.score, 0);
  const totalQuestions = mockQuizResults.reduce((sum, r) => sum + r.totalQuestions, 0);
  const averageAccuracy = totalQuestions > 0 ? (totalScore / totalQuestions) * 100 : 0;
  const totalTime = mockQuizResults.reduce((sum, r) => sum + r.timeTaken, 0);
  const averageTime = totalQuizzes > 0 ? (totalTime / totalQuizzes) / 60 : 0; // in minutes

  return (
    <div className="flex-1 space-y-4">
      <PageHeader title={`Welcome back, ${mockUser.name}!`} description="Here's a snapshot of your learning journey." />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Quizzes"
          value={totalQuizzes.toString()}
          icon={BookOpen}
          description="Number of quizzes you've attempted."
        />
        <StatCard
          title="Average Accuracy"
          value={`${averageAccuracy.toFixed(1)}%`}
          icon={Target}
          description="Your average score across all quizzes."
        />
        <StatCard
          title="Total Study Time"
          value={`${(totalTime / 60).toFixed(0)} min`}
          icon={Clock}
          description="Total time spent on quizzes."
        />
         <StatCard
          title="Weakest Area"
          value="Supervised Learning"
          icon={BarChart2}
          description="Topic with the lowest accuracy."
        />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-4">
          <PerformanceChart data={mockTopicPerformance} />
        </div>
        <div className="lg:col-span-3">
          <RecommendationsCard />
        </div>
      </div>
      <div className="grid gap-4">
        <BadgesCard />
      </div>
    </div>
  );
}
