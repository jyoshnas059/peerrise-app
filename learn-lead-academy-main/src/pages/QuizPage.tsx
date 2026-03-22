import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { quizQuestions, getUser, saveUser } from '@/lib/store';
import { CheckCircle, XCircle, ArrowRight, Trophy, BookOpen } from 'lucide-react';

const PASSING_SCORE = 70; // 70%+ = mentor

const QuizPage = () => {
  const navigate = useNavigate();
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [quizDone, setQuizDone] = useState(false);

  const question = quizQuestions[currentQ];
  const progress = ((currentQ + (quizDone ? 1 : 0)) / quizQuestions.length) * 100;

  const handleAnswer = (index: number) => {
    if (showResult) return;
    setSelectedAnswer(index);
    setShowResult(true);
    const newAnswers = [...answers, index];
    setAnswers(newAnswers);
    if (index === question.correctAnswer) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentQ < quizQuestions.length - 1) {
      setCurrentQ(currentQ + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizDone(true);
    }
  };

  const handleFinish = () => {
    const user = getUser();
    if (user) {
      const percentage = (score / quizQuestions.length) * 100;
      user.role = percentage >= PASSING_SCORE ? 'mentor' : 'learner';
      user.quizScore = percentage;
      saveUser(user);
    }
    navigate('/courses');
  };

  const percentage = (score / quizQuestions.length) * 100;
  const isMentor = percentage >= PASSING_SCORE;

  if (quizDone) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Card className="max-w-lg w-full shadow-soft animate-scale-in">
          <CardContent className="p-8 text-center space-y-6">
            <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center ${isMentor ? 'gradient-mentor' : 'gradient-primary'}`}>
              <Trophy className="w-10 h-10 text-primary-foreground" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground">Quiz Complete!</h2>
              <p className="text-muted-foreground mt-2">
                You scored <span className="font-bold text-foreground">{score}/{quizQuestions.length}</span> ({Math.round(percentage)}%)
              </p>
            </div>
            <div className={`p-4 rounded-xl ${isMentor ? 'bg-mentor/10' : 'bg-primary/10'}`}>
              <p className={`font-semibold ${isMentor ? 'text-mentor' : 'text-primary'}`}>
                {isMentor ? '🎉 You qualify as a Mentor!' : '📚 You\'re assigned as a Learner!'}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                {isMentor
                  ? 'Your strong knowledge can help other students learn better.'
                  : 'You\'ll be matched with a peer mentor to help you learn at your pace.'}
              </p>
            </div>
            <Button onClick={handleFinish} className="w-full gradient-primary text-primary-foreground hover:opacity-90">
              <BookOpen className="w-4 h-4 mr-2" /> Browse Courses
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="max-w-2xl w-full space-y-6">
        <div className="text-center animate-fade-in">
          <h1 className="text-2xl font-bold text-foreground">Assessment Quiz</h1>
          <p className="text-muted-foreground">Answer these questions to determine your role</p>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Question {currentQ + 1} of {quizQuestions.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Card className="shadow-soft animate-fade-in">
          <CardContent className="p-6 space-y-5">
            <div className="flex items-start gap-3">
              <span className="text-xs font-medium px-2 py-1 rounded-full bg-primary/10 text-primary">{question.subject}</span>
              <span className="text-xs font-medium px-2 py-1 rounded-full bg-secondary/10 text-secondary">{question.difficulty}</span>
            </div>
            <h3 className="text-lg font-semibold text-foreground">{question.question}</h3>
            <div className="space-y-3">
              {question.options.map((opt, i) => {
                let optClass = 'border-border hover:border-primary/50 cursor-pointer';
                if (showResult) {
                  if (i === question.correctAnswer) optClass = 'border-success bg-success/5';
                  else if (i === selectedAnswer) optClass = 'border-destructive bg-destructive/5';
                  else optClass = 'border-border opacity-50';
                } else if (i === selectedAnswer) {
                  optClass = 'border-primary bg-primary/5';
                }

                return (
                  <button
                    key={i}
                    onClick={() => handleAnswer(i)}
                    disabled={showResult}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all ${optClass} flex items-center justify-between`}
                  >
                    <span className="text-sm text-foreground">{opt}</span>
                    {showResult && i === question.correctAnswer && <CheckCircle className="w-5 h-5 text-success flex-shrink-0" />}
                    {showResult && i === selectedAnswer && i !== question.correctAnswer && <XCircle className="w-5 h-5 text-destructive flex-shrink-0" />}
                  </button>
                );
              })}
            </div>
            {showResult && (
              <Button onClick={handleNext} className="w-full gradient-primary text-primary-foreground hover:opacity-90">
                {currentQ < quizQuestions.length - 1 ? (
                  <>Next <ArrowRight className="w-4 h-4 ml-2" /></>
                ) : (
                  'See Results'
                )}
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default QuizPage;
