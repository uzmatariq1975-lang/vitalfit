import { Card } from '@/components/ui/card';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const weeklyData = [
  { day: 'Mon', steps: 8200, calories: 520, workoutMin: 45 },
  { day: 'Tue', steps: 6500, calories: 380, workoutMin: 30 },
  { day: 'Wed', steps: 10200, calories: 680, workoutMin: 60 },
  { day: 'Thu', steps: 7400, calories: 490, workoutMin: 40 },
  { day: 'Fri', steps: 9100, calories: 610, workoutMin: 55 },
  { day: 'Sat', steps: 5300, calories: 310, workoutMin: 20 },
  { day: 'Sun', steps: 7245, calories: 512, workoutMin: 35 },
];

export default function ProgressCharts() {
  return (
    <div className="space-y-8">
      <Card className="p-8 border-gray-100 rounded-[40px] shadow-sm bg-white overflow-hidden relative">
        <h4 className="text-xl font-black text-gray-900 mb-8 flex items-center gap-3">
          <div className="w-2 h-8 bg-indigo-600 rounded-full"></div>
          Weekly Activity Trends
        </h4>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={weeklyData}>
              <defs>
                <linearGradient id="stepsGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="10 10" vertical={false} stroke="#F1F5F9" />
              <XAxis 
                dataKey="day" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94A3B8', fontSize: 10, fontWeight: 700 }}
                dy={15}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#94A3B8', fontSize: 10, fontWeight: 700 }}
                dx={-10}
              />
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '20px', 
                  border: 'none', 
                  boxShadow: '0 10px 30px -10px rgba(0,0,0,0.1)',
                  padding: '10px 20px',
                  fontWeight: 900
                }} 
              />
              <Area 
                type="monotone" 
                dataKey="steps" 
                stroke="#6366f1" 
                strokeWidth={4}
                fill="url(#stepsGradient)" 
                animationDuration={2000}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="p-8 border-gray-100 rounded-[40px] shadow-sm bg-white">
          <h4 className="text-lg font-black text-gray-900 mb-6">Calories Burned</h4>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="10 10" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 10, fontWeight: 700 }} />
                <Bar dataKey="calories" fill="#F97316" radius={[15, 15, 0, 0]} barSize={20} animationDuration={1500} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-8 border-gray-100 rounded-[40px] shadow-sm bg-white">
          <h4 className="text-lg font-black text-gray-900 mb-6">Study Minutes</h4>
          <div className="h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="10 10" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 10, fontWeight: 700 }} />
                <Bar dataKey="workoutMin" fill="#22C55E" radius={[15, 15, 0, 0]} barSize={20} animationDuration={1500} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}
