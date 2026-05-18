import { Card } from '@/components/ui/card';
import { Flame } from 'lucide-react';

const quotes = [
  { text: "A healthy body and a healthy mind leads to a happy life.", author: "Anonymous" },
  { text: "Take care of your body. It's the only place you have to live.", author: "Jim Rohn" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "Push yourself because no one else is going to do it for you.", author: "Unknown" },
  { text: "Success is the sum of small efforts, repeated day in and day out.", author: "Robert Collier" },
  { text: "Don't wish for it. Work for it.", author: "Unknown" },
  { text: "Your body can stand almost anything. It's your mind you have to convince.", author: "Unknown" },
];

function getDailyQuote() {
  const today = new Date();
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
  return quotes[seed % quotes.length];
}

export default function MotivationCard() {
  const quote = getDailyQuote();

  return (
    <Card className="bg-indigo-600 rounded-[40px] p-8 text-white relative overflow-hidden group border border-indigo-400/20 shadow-xl shadow-indigo-900/10">
      <div className="relative z-10">
        <h4 className="font-bold text-lg mb-4">Motivation</h4>
        <blockquote className="text-indigo-100 italic font-medium leading-relaxed mb-8">
          "{quote.text}"
        </blockquote>
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-white/20 rounded-2xl backdrop-blur-sm flex items-center justify-center">
            <Flame className="w-5 h-5" />
          </div>
          <p className="text-sm font-bold">— {quote.author}</p>
        </div>
      </div>
      {/* Abstract Background Shapes */}
       <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-white/10 transition-colors"></div>
       <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full -ml-8 -mb-8 blur-xl"></div>
    </Card>
  );
}
