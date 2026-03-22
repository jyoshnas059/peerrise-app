import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { saveUser, UserRole } from '@/lib/store';
import { GraduationCap, Users, HelpCircle } from 'lucide-react';
import heroImage from '@/assets/hero-learning.png';

const LoginPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<'login' | 'role'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [year, setYear] = useState('');
  const [branch, setBranch] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && email.trim()) {
      setStep('role');
    }
  };

  const handleRoleSelect = (role: UserRole) => {
    saveUser({
      name,
      email,
      role,
      enrolledCourses: [],
      year,
      branch,
    });

    if (role === 'unknown') {
      navigate('/quiz');
    } else if (role === 'mentor') {
      navigate('/courses');
    } else {
      navigate('/courses');
    }
  };

  const roles = [
    {
      role: 'learner' as UserRole,
      title: 'I am a Learner',
      description: 'I want to learn from peer mentors at my own pace',
      icon: GraduationCap,
      className: 'border-primary/30 hover:border-primary hover:shadow-soft',
      iconBg: 'gradient-primary',
    },
    {
      role: 'mentor' as UserRole,
      title: 'I am a Mentor',
      description: 'I want to help other students understand concepts better',
      icon: Users,
      className: 'border-mentor/30 hover:border-mentor hover:shadow-lg',
      iconBg: 'gradient-mentor',
    },
    {
      role: 'unknown' as UserRole,
      title: "I Don't Know",
      description: 'Take a quick quiz to find out if you should be a mentor or learner',
      icon: HelpCircle,
      className: 'border-secondary/30 hover:border-secondary hover:shadow-warm',
      iconBg: 'gradient-warm',
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-5xl grid md:grid-cols-2 gap-8 items-center">
        {/* Left - Hero */}
        <div className="hidden md:flex flex-col items-center text-center space-y-6 animate-fade-in">
          <img src={heroImage} alt="Peer Learning" className="w-80 h-80 object-contain" />
          <div>
            <h1 className="text-3xl font-bold text-foreground">Peer-Learning Hub</h1>
            <p className="text-muted-foreground mt-2 max-w-sm">
              A structured peer-learning system for B.Tech students to learn and grow together
            </p>
          </div>
        </div>

        {/* Right - Form */}
        <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
          {step === 'login' ? (
            <Card className="shadow-soft">
              <CardHeader className="text-center">
                <div className="md:hidden mb-4">
                  <h1 className="text-2xl font-bold text-foreground">Peer-Learning Hub</h1>
                </div>
                <CardTitle className="text-2xl">Welcome! 👋</CardTitle>
                <CardDescription>Enter your details to get started</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label htmlFor="year">Year</Label>
                      <select id="year" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" value={year} onChange={(e) => setYear(e.target.value)} required>
                        <option value="">Select</option>
                        <option value="1st Year">1st Year</option>
                        <option value="2nd Year">2nd Year</option>
                        <option value="3rd Year">3rd Year</option>
                        <option value="4th Year">4th Year</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="branch">Branch</Label>
                      <select id="branch" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" value={branch} onChange={(e) => setBranch(e.target.value)} required>
                        <option value="">Select</option>
                        <option value="CSE">CSE</option>
                        <option value="ECE">ECE</option>
                        <option value="EEE">EEE</option>
                        <option value="Mechanical">Mechanical</option>
                        <option value="Civil">Civil</option>
                      </select>
                    </div>
                  </div>
                  <Button type="submit" className="w-full gradient-primary text-primary-foreground hover:opacity-90 transition-opacity">
                    Continue
                  </Button>
                </form>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-foreground">Choose Your Role</h2>
                <p className="text-muted-foreground mt-1">Hi {name}! How would you like to participate?</p>
              </div>
              {roles.map((r, i) => (
                <Card
                  key={r.role}
                  className={`cursor-pointer transition-all duration-300 ${r.className} animate-slide-up`}
                  style={{ animationDelay: `${i * 0.1}s` }}
                  onClick={() => handleRoleSelect(r.role)}
                >
                  <CardContent className="flex items-center gap-4 p-5">
                    <div className={`w-12 h-12 rounded-xl ${r.iconBg} flex items-center justify-center flex-shrink-0`}>
                      <r.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{r.title}</h3>
                      <p className="text-sm text-muted-foreground">{r.description}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
