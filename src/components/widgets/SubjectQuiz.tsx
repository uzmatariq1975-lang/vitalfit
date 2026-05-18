import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, XCircle, Trophy, RefreshCw } from 'lucide-react';

const allQuestions: Record<string, any[]> = {
  'Functional English': [
    { q: 'Which of the following is a correct sentence?', options: ['She go to school.', 'She goes to school.', 'She going to school.', 'She gone to school.'], answer: 1 },
    { q: 'What is the plural of "child"?', options: ['Childs', 'Children', 'Childrens', 'Childes'], answer: 1 },
    { q: 'Choose the correct article: ___ apple a day keeps the doctor away.', options: ['A', 'An', 'The', 'No article'], answer: 1 },
    { q: 'What type of word is "quickly"?', options: ['Noun', 'Adjective', 'Adverb', 'Verb'], answer: 2 },
  ],
  'Computer Programming': [
    { q: 'What does HTML stand for?', options: ['Hyper Text Makeup Language', 'Hyper Text Markup Language', 'High Tech Markup Language', 'Hyper Transfer Markup Language'], answer: 1 },
    { q: 'Which symbol is used for comments in Python?', options: ['//', '#', '/*', '--'], answer: 1 },
    { q: 'What is the output of: print(2 ** 3) in Python?', options: ['6', '5', '8', '9'], answer: 2 },
    { q: 'Which data type stores True or False?', options: ['Integer', 'String', 'Boolean', 'Float'], answer: 2 },
  ],
  'Islamic Studies': [
    { q: 'How many pillars of Islam are there?', options: ['3', '4', '5', '6'], answer: 2 },
    { q: 'What is the holy book of Islam?', options: ['Bible', 'Torah', 'Quran', 'Vedas'], answer: 2 },
    { q: 'Who was the last Prophet in Islam?', options: ['Ibrahim (AS)', 'Isa (AS)', 'Musa (AS)', 'Muhammad (SAW)'], answer: 3 },
    { q: 'What is Ramadan?', options: ['A pilgrimage', 'A month of fasting', 'A prayer time', 'A festival'], answer: 1 },
  ],
  'AICT': [
    { q: 'What does ICT stand for?', options: ['Informatics', 'Information and Communication Technology', 'Internet and Computer Technology', 'Integrated Communication Technology'], answer: 1 },
    { q: 'What is the function of RAM?', options: ['Permanent storage', 'Temporary memory', 'Processing data', 'Displaying output'], answer: 1 },
    { q: 'What does "CPU" stand for?', options: ['Central Power Unit', 'Central Processing Unit', 'Computer Processing Unit', 'Core Processing Unit'], answer: 1 },
    { q: 'What is the main function of a router?', options: ['Store files', 'Print documents', 'Direct network traffic', 'Display images'], answer: 2 },
  ],
};

const subjects = ['Functional English', 'Computer Programming', 'Islamic Studies', 'AICT'];
const subjectColors: Record<string, string> = {
  'Functional English': 'bg-blue-100 text-blue-700',
  'Computer Programming': 'bg-green-100 text-green-700',
  'Islamic Studies': 'bg-purple-100 text-purple-700',
  'AICT': 'bg-orange-100 text-orange-700',
};
const subjectEmoji: Record<string, string> = {
  'Functional English': '📖',
  'Computer Programming': '💻',
  'Islamic Studies': '☪️',
  'AICT': '🖥️',
};

export default function SubjectQuiz() {
  const [subject, setSubject] = useState<string | null>(null);
  const [questions, setQuestions] = useState<any[]>([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [results, setResults] = useState<any[]>([]);

  const startQuiz = (sub: string) => {
    const qs = [...(allQuestions[sub] || [])].sort(() => Math.random() - 0.5).slice(0, 10);
    setSubject(sub);
    setQuestions(qs);
    setCurrent(0);
    setSelected(null);
    setAnswered(false);
    setScore(0);
    setFinished(false);
    setResults([]);
  };

  const handleSelect = (idx: number) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    const correct = idx === questions[current].answer;
    if (correct) setScore(s => s + 1);
    setResults(r => [...r, { correct, selected: idx, answer: questions[current].answer }]);
  };

  const handleNext = () => {
    if (current + 1 >= questions.length) {
      setFinished(true);
    } else {
      setCurrent(c => c + 1);
      setSelected(null);
      setAnswered(false);
    }
  };

  if (!subject) {
    return (
      <div className="space-y-4">
        <div>
          <h3 className="font-bold text-lg mb-1">📝 Subject Quiz</h3>
          <p className="text-sm text-muted-foreground">Select a subject to start a quick quiz</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {subjects.map(s => (
            <Card key={s} className="p-5 cursor-pointer hover:shadow-lg hover:border-indigo-500/40 border-2 border-gray-100 transition-all group rounded-3xl" onClick={() => startQuiz(s)}>
              <div className="flex items-center gap-3">
                <div className="text-3xl">{subjectEmoji[s]}</div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900">{s}</h4>
                  <Badge className={`mt-1 text-[10px] ${subjectColors[s]} border-none rounded-full`}>{s}</Badge>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="space-y-4">
        <Card className="p-8 text-center bg-indigo-50/50 border-indigo-100 rounded-[40px]">
          <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
          <h3 className="text-2xl font-black text-gray-900 mb-1">Quiz Completed!</h3>
          <p className="text-gray-500 font-bold mb-6 italic">{subject}</p>
          <div className="text-6xl font-black text-indigo-600 mb-2">{score}/{questions.length}</div>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">{pct}% Correct</p>
        </Card>

        <div className="flex gap-4">
          <Button className="flex-1 rounded-2xl h-12 font-bold bg-indigo-600 hover:bg-indigo-700" onClick={() => startQuiz(subject)}><RefreshCw className="w-4 h-4 mr-2" /> Retake Quiz</Button>
          <Button variant="outline" className="flex-1 rounded-2xl h-12 font-bold" onClick={() => setSubject(null)}>Change Subject</Button>
        </div>
      </div>
    );
  }

  const q = questions[current];
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{subjectEmoji[subject]}</span>
          <div>
            <h4 className="font-bold text-gray-900">{subject}</h4>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Question {current + 1} of {questions.length}</p>
          </div>
        </div>
        <Badge className="bg-green-100 text-green-700 font-black rounded-full px-3">{score} correct</Badge>
      </div>

      <Card className="p-8 rounded-[40px] border-gray-100 shadow-sm">
        <p className="font-bold text-gray-900 text-lg mb-8">{q.q}</p>
        <div className="space-y-3">
          {q.options.map((opt: string, i: number) => {
            let cls = 'w-full text-left p-4 rounded-2xl border-2 transition-all text-sm font-bold flex items-center justify-between ';
            if (!answered) {
              cls += 'border-gray-50 hover:border-indigo-500/50 hover:bg-gray-50 cursor-pointer';
            } else if (i === q.answer) {
              cls += 'border-green-500 bg-green-50 text-green-800';
            } else if (i === selected && selected !== q.answer) {
              cls += 'border-pink-400 bg-pink-50 text-pink-800';
            } else {
              cls += 'border-gray-50 opacity-40';
            }
            return (
              <button key={i} className={cls} onClick={() => handleSelect(i)}>
                <span>{opt}</span>
                {answered && i === q.answer && <CheckCircle2 className="w-5 h-5" />}
                {answered && i === selected && selected !== q.answer && <XCircle className="w-5 h-5" />}
              </button>
            );
          })}
        </div>
      </Card>

      {answered && (
        <Button className="w-full h-14 rounded-2xl font-black bg-indigo-600 hover:bg-indigo-700 shadow-xl shadow-indigo-900/10 active:scale-95 transition-all" onClick={handleNext}>
          {current + 1 >= questions.length ? '🏆 Finish Quiz' : 'Next Question →'}
        </Button>
      )}
    </div>
  );
}
