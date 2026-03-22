import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import { courses, getUser, mockMentors } from '@/lib/store';
import { ArrowLeft, BookOpen, MessageCircle, Video, Star, CheckCircle, Send, User, Play } from 'lucide-react';

const DashboardPage = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const user = getUser();
  const course = courses.find(c => c.id === courseId);
  const [activeTab, setActiveTab] = useState<'overview' | 'chat' | 'video' | 'feedback'>('overview');
  const [completedTopics, setCompletedTopics] = useState<string[]>([]);
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'mentor'; text: string }[]>([
    { role: 'mentor', text: 'Hi! I\'m your peer mentor. Feel free to ask any doubts about this course. No question is too simple! 😊' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [feedbackRating, setFeedbackRating] = useState(0);
  const [feedbackComment, setFeedbackComment] = useState('');
  const [feedbackSent, setFeedbackSent] = useState(false);

  if (!user || !course) {
    navigate('/');
    return null;
  }

  const mentor = mockMentors.find(m => m.expertise.includes(course.subject)) || mockMentors[0];
  const progressValue = (completedTopics.length / course.topics.length) * 100;

  const toggleTopic = (topic: string) => {
    setCompletedTopics(prev => prev.includes(topic) ? prev.filter(t => t !== topic) : [...prev, topic]);
  };

  const sendChat = () => {
    if (!chatInput.trim()) return;
    setChatMessages(prev => [...prev, { role: 'user', text: chatInput }]);
    const input = chatInput;
    setChatInput('');
    // Simulated mentor response
    setTimeout(() => {
      setChatMessages(prev => [...prev, { role: 'mentor', text: `Great question about "${input}"! Let me explain this in a simple way. The key concept here is to break it down into smaller parts. Would you like me to give you an example?` }]);
    }, 1000);
  };

  const submitFeedback = () => {
    if (feedbackRating > 0) {
      setFeedbackSent(true);
    }
  };

  const tabs = [
    { id: 'overview' as const, label: 'Overview', icon: BookOpen },
    { id: 'chat' as const, label: 'Chat', icon: MessageCircle },
    { id: 'video' as const, label: 'AI Videos', icon: Video },
    { id: 'feedback' as const, label: 'Feedback', icon: Star },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => navigate('/courses')}>
            <ArrowLeft className="w-4 h-4 mr-1" /> Courses
          </Button>
          <div className="flex-1">
            <h1 className="text-lg font-bold text-foreground">{course.icon} {course.name}</h1>
            <p className="text-xs text-muted-foreground">{course.subject} • {course.year}</p>
          </div>
          <span className={`text-xs font-medium px-3 py-1.5 rounded-full ${user.role === 'mentor' ? 'gradient-mentor text-primary-foreground' : 'gradient-primary text-primary-foreground'}`}>
            {user.name}
          </span>
        </div>
      </header>

      <div className="container max-w-6xl mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-4">
            {/* Mentor Card */}
            <Card className="shadow-soft">
              <CardContent className="p-4 text-center space-y-3">
                <div className="text-4xl">{mentor.avatar}</div>
                <div>
                  <p className="font-semibold text-foreground text-sm">Assigned Mentor</p>
                  <p className="text-primary font-medium">{mentor.name}</p>
                  <div className="flex items-center justify-center gap-1 mt-1">
                    <Star className="w-3 h-3 text-secondary fill-secondary" />
                    <span className="text-xs text-muted-foreground">{mentor.rating} rating</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Progress */}
            <Card>
              <CardContent className="p-4 space-y-3">
                <p className="text-sm font-medium text-foreground">Progress</p>
                <Progress value={progressValue} className="h-2" />
                <p className="text-xs text-muted-foreground">{completedTopics.length}/{course.topics.length} topics completed</p>
              </CardContent>
            </Card>

            {/* Tabs */}
            <div className="space-y-1.5">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm transition-colors ${
                    activeTab === tab.id ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === 'overview' && (
              <div className="space-y-4 animate-fade-in">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Course Topics</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {course.topics.map(topic => (
                      <button
                        key={topic}
                        onClick={() => toggleTopic(topic)}
                        className={`w-full flex items-center gap-3 p-3 rounded-lg border transition-all ${
                          completedTopics.includes(topic) ? 'border-success/30 bg-success/5' : 'border-border hover:border-primary/30'
                        }`}
                      >
                        <CheckCircle className={`w-5 h-5 flex-shrink-0 ${completedTopics.includes(topic) ? 'text-success' : 'text-border'}`} />
                        <span className={`text-sm ${completedTopics.includes(topic) ? 'text-muted-foreground line-through' : 'text-foreground'}`}>{topic}</span>
                      </button>
                    ))}
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader><CardTitle className="text-lg">Learning Materials</CardTitle></CardHeader>
                  <CardContent className="space-y-2">
                    <div className="p-3 rounded-lg border border-border flex items-center gap-3">
                      <BookOpen className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-sm font-medium text-foreground">Basic Concepts Explained (PDF)</p>
                        <p className="text-xs text-muted-foreground">Beginner-friendly notes</p>
                      </div>
                    </div>
                    <div className="p-3 rounded-lg border border-border flex items-center gap-3">
                      <BookOpen className="w-5 h-5 text-secondary" />
                      <div>
                        <p className="text-sm font-medium text-foreground">Practice Worksheet 1</p>
                        <p className="text-xs text-muted-foreground">Solved examples & exercises</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'chat' && (
              <Card className="h-[600px] flex flex-col animate-fade-in">
                <CardHeader className="pb-3 border-b border-border">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <MessageCircle className="w-5 h-5 text-primary" /> Chat with {mentor.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 overflow-y-auto p-4 space-y-3">
                  {chatMessages.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                        msg.role === 'user' ? 'gradient-primary text-primary-foreground rounded-br-md' : 'bg-muted text-foreground rounded-bl-md'
                      }`}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                </CardContent>
                <div className="p-4 border-t border-border flex gap-2">
                  <Textarea
                    value={chatInput}
                    onChange={e => setChatInput(e.target.value)}
                    placeholder="Ask a doubt..."
                    className="resize-none min-h-[40px] max-h-[80px]"
                    onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendChat(); } }}
                  />
                  <Button onClick={sendChat} className="gradient-primary text-primary-foreground px-3">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            )}

            {activeTab === 'video' && (
              <div className="space-y-4 animate-fade-in">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Video className="w-5 h-5 text-primary" /> AI-Powered Video Explanations
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {course.topics.map((topic, i) => (
                      <div key={topic} className="p-4 rounded-xl border border-border hover:border-primary/30 transition-all cursor-pointer flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0">
                          <Play className="w-5 h-5 text-primary-foreground ml-0.5" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-foreground">{topic}</p>
                          <p className="text-xs text-muted-foreground">AI-generated explanation • {5 + i * 2} mins</p>
                        </div>
                      </div>
                    ))}
                    <p className="text-xs text-muted-foreground text-center pt-2">
                      🤖 Videos are generated by AI to explain concepts in simple language
                    </p>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'feedback' && (
              <Card className="animate-fade-in">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Star className="w-5 h-5 text-secondary" /> Feedback & Progress
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {feedbackSent ? (
                    <div className="text-center py-8 space-y-3">
                      <CheckCircle className="w-16 h-16 text-success mx-auto" />
                      <h3 className="text-lg font-semibold text-foreground">Thank you for your feedback!</h3>
                      <p className="text-muted-foreground">Your feedback helps improve the peer-learning experience.</p>
                    </div>
                  ) : (
                    <>
                      <div>
                        <p className="text-sm font-medium text-foreground mb-3">Rate your mentor experience</p>
                        <div className="flex gap-2">
                          {[1, 2, 3, 4, 5].map(star => (
                            <button key={star} onClick={() => setFeedbackRating(star)}>
                              <Star className={`w-8 h-8 transition-colors ${star <= feedbackRating ? 'text-secondary fill-secondary' : 'text-border'}`} />
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground mb-2">Your comments</p>
                        <Textarea
                          value={feedbackComment}
                          onChange={e => setFeedbackComment(e.target.value)}
                          placeholder="Share your learning experience, what helped, what can be improved..."
                          rows={4}
                        />
                      </div>
                      <Button onClick={submitFeedback} className="gradient-warm text-primary-foreground hover:opacity-90" disabled={feedbackRating === 0}>
                        Submit Feedback
                      </Button>
                    </>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
