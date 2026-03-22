import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { courses, getUser, saveUser } from '@/lib/store';
import { Search, BookOpen, ArrowRight, Filter } from 'lucide-react';

const CoursesPage = () => {
  const navigate = useNavigate();
  const user = getUser();
  const [search, setSearch] = useState('');
  const [filterSubject, setFilterSubject] = useState('All');
  const [filterYear, setFilterYear] = useState('All');

  if (!user) {
    navigate('/');
    return null;
  }

  const subjects = ['All', ...new Set(courses.map(c => c.subject))];
  const years = ['All', ...new Set(courses.map(c => c.year))];

  const filtered = courses.filter(c => {
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.subject.toLowerCase().includes(search.toLowerCase());
    const matchSubject = filterSubject === 'All' || c.subject === filterSubject;
    const matchYear = filterYear === 'All' || c.year === filterYear;
    return matchSearch && matchSubject && matchYear;
  });

  const handleEnroll = (courseId: string) => {
    if (!user.enrolledCourses.includes(courseId)) {
      user.enrolledCourses = [...user.enrolledCourses, courseId];
      saveUser(user);
    }
    navigate(`/dashboard/${courseId}`);
  };

  const difficultyColor = (d: string) => {
    switch (d) {
      case 'beginner': return 'bg-success/10 text-success';
      case 'intermediate': return 'bg-secondary/10 text-secondary';
      case 'advanced': return 'bg-destructive/10 text-destructive';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-foreground">📚 Course Catalog</h1>
            <p className="text-sm text-muted-foreground">
              {user.role === 'mentor' ? 'Choose courses to mentor students in' : 'Choose courses to learn with peer mentors'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className={`text-xs font-medium px-3 py-1.5 rounded-full ${user.role === 'mentor' ? 'gradient-mentor text-primary-foreground' : 'gradient-primary text-primary-foreground'}`}>
              {user.role === 'mentor' ? '🎓 Mentor' : '📖 Learner'}
            </span>
            <Button variant="outline" size="sm" onClick={() => { localStorage.clear(); navigate('/'); }}>Logout</Button>
          </div>
        </div>
      </header>

      <main className="container max-w-6xl mx-auto px-4 py-8 space-y-6">
        {/* Search & Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search courses..." value={search} onChange={e => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-2">
            <select className="h-10 rounded-md border border-input bg-background px-3 text-sm" value={filterSubject} onChange={e => setFilterSubject(e.target.value)}>
              {subjects.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <select className="h-10 rounded-md border border-input bg-background px-3 text-sm" value={filterYear} onChange={e => setFilterYear(e.target.value)}>
              {years.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
        </div>

        {/* Course Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((course, i) => (
            <Card key={course.id} className="hover:shadow-soft transition-all duration-300 cursor-pointer group animate-fade-in" style={{ animationDelay: `${i * 0.05}s` }} onClick={() => handleEnroll(course.id)}>
              <CardContent className="p-5 space-y-3">
                <div className="flex items-start justify-between">
                  <span className="text-3xl">{course.icon}</span>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${difficultyColor(course.difficulty)}`}>
                    {course.difficulty}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{course.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{course.subject} • {course.year}</p>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">{course.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {course.topics.slice(0, 3).map(t => (
                    <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground">{t}</span>
                  ))}
                  {course.topics.length > 3 && <span className="text-xs text-muted-foreground">+{course.topics.length - 3}</span>}
                </div>
                <Button variant="ghost" size="sm" className="w-full mt-2 text-primary group-hover:bg-primary/5">
                  {user.role === 'mentor' ? 'Mentor This Course' : 'Start Learning'} <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <Filter className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>No courses found matching your filters.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default CoursesPage;
