import { useState } from 'react';
import { Link } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Apple, 
  Chrome, 
  ArrowLeft, 
  User,
  Briefcase,
  ShieldCheck,
  Zap,
  Star
} from 'lucide-react';
import { AmbientBackground } from '../components/Effects';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Tabs, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';

export default function SignupPage() {
  const [view, setView] = useState<'signup' | 'signin'>('signup');
  const [role, setRole] = useState<'user' | 'freelancer'>('user');
  const [password, setPassword] = useState('');
  
  const getPasswordStrength = (pass: string) => {
    let score = 0;
    if (pass.length > 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    return score;
  };

  const strength = getPasswordStrength(password);
  
  const strengthLabels = ['Weak', 'Fair', 'Good', 'Strong'];
  const strengthColors = [
    'bg-red-400',
    'bg-orange-400',
    'bg-yellow-400',
    'bg-green-500'
  ];

  const handleToggleView = () => {
    setView(prev => prev === 'signup' ? 'signin' : 'signup');
    setPassword('');
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#FAFAFA] font-sans text-gray-900 selection:bg-black selection:text-white">
      <AmbientBackground />
      
      <div className="relative z-10 flex min-h-screen">
        {/* Left Column - Branding (Desktop Only) */}
        <div className="hidden w-1/2 flex-col justify-between p-12 lg:flex">
          <Link 
            to="/" 
            className="flex items-center gap-2 text-sm font-bold tracking-[0.2em] text-black transition-opacity hover:opacity-70"
          >
            <ArrowLeft className="h-4 w-4" />
            D I G I T H U B
          </Link>
          
          <div className="max-w-md">
            <AnimatePresence mode="wait">
              <motion.div
                key={view}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <h1 className="mb-6 text-5xl font-medium leading-[1.1] tracking-tight text-black">
                  {view === 'signin' 
                    ? "Welcome back to DIGITHUB."
                    : role === 'user' 
                      ? "Unlock your digital potential." 
                      : "Showcase your expertise to the world."}
                </h1>
                <p className="text-lg font-light text-gray-500">
                  {view === 'signin'
                    ? "Log in to access your digital assets, continue your learning, or manage your freelancer profile."
                    : `Join thousands of ${role === 'user' ? 'learners' : 'creators'} building the future of the Algerian digital economy.`}
                </p>
              </motion.div>
            </AnimatePresence>
            
            <div className="mt-12 space-y-6">
              {[
                { icon: Zap, text: "Instant access to premium assets" },
                { icon: ShieldCheck, text: "Secure local payment integration" },
                { icon: Star, text: "Vetted community of experts" }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-4 text-sm font-medium text-gray-600"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white shadow-sm border border-gray-100">
                    <item.icon className="h-4 w-4 text-black" />
                  </div>
                  {item.text}
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="text-xs font-medium tracking-wide text-gray-400">
            © {new Date().getFullYear()} DIGITHUB. PROUDLY BUILT IN ALGERIA.
          </div>
        </div>

        {/* Right Column - Form */}
        <div className="flex w-full items-center justify-center p-6 lg:w-1/2">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md"
          >
            <div className="mb-8 flex justify-between items-center lg:hidden">
               <Link to="/" className="text-sm font-bold tracking-[0.2em] text-black">D I G I T H U B</Link>
            </div>

            <Card className="border-gray-100 bg-white/70 shadow-[0_8px_30px_rgb(0,0,0,0.04)] backdrop-blur-xl overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={view}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                >
                  <CardHeader className="space-y-1 pb-4">
                    <CardTitle className="text-2xl font-semibold tracking-tight">
                      {view === 'signup' ? 'Create an account' : 'Sign in'}
                    </CardTitle>
                    <CardDescription className="text-gray-500">
                      {view === 'signup' 
                        ? 'Enter your details to get started on the platform.' 
                        : 'Welcome back! Log in to your DIGITHUB account.'}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-6">
                    {view === 'signup' && (
                      <Tabs 
                        defaultValue="user" 
                        onValueChange={(v) => setRole(v as 'user' | 'freelancer')}
                        className="w-full"
                      >
                        <TabsList className="grid w-full grid-cols-2 h-11 p-1 bg-gray-100/50 rounded-xl">
                          <TabsTrigger value="user" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
                            <User className="mr-2 h-4 w-4" />
                            Individual
                          </TabsTrigger>
                          <TabsTrigger value="freelancer" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
                            <Briefcase className="mr-2 h-4 w-4" />
                            Freelancer
                          </TabsTrigger>
                        </TabsList>
                      </Tabs>
                    )}
                    
                    <div className="grid gap-4 mt-2">
                      {view === 'signup' && (
                        <div className="grid grid-cols-2 gap-4">
                          <div className="grid gap-2">
                            <Label htmlFor="first-name">First Name</Label>
                            <Input id="first-name" placeholder="John" className="bg-white/50 border-gray-200 focus-visible:ring-black/5" />
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="last-name">Last Name</Label>
                            <Input id="last-name" placeholder="Doe" className="bg-white/50 border-gray-200 focus-visible:ring-black/5" />
                          </div>
                        </div>
                      )}
                      
                      <div className="grid gap-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" placeholder="name@example.com" className="bg-white/50 border-gray-200 focus-visible:ring-black/5" />
                      </div>
                      
                      <div className="grid gap-2">
                        <div className="flex items-center justify-between">
                          <Label htmlFor="password">Password</Label>
                          {view === 'signin' && (
                            <a href="#" className="text-xs font-medium text-gray-500 hover:text-black">
                              Forgot password?
                            </a>
                          )}
                        </div>
                        <Input 
                          id="password" 
                          type="password" 
                          placeholder="••••••••" 
                          className="bg-white/50 border-gray-200 focus-visible:ring-black/5" 
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                        />
                        
                        {/* Password Strength Meter (Signup Only) */}
                        {view === 'signup' && password && (
                          <div className="mt-1 space-y-2">
                            <div className="flex h-1 gap-1">
                              {[0, 1, 2, 3].map((i) => (
                                <div 
                                  key={i}
                                  className={`h-full flex-1 rounded-full transition-all duration-500 ${
                                    i < strength ? strengthColors[strength - 1] : 'bg-gray-100'
                                  }`}
                                />
                              ))}
                            </div>
                            <p className={`text-[10px] font-bold uppercase tracking-wider ${
                              strength > 0 ? 'text-gray-600' : 'text-gray-400'
                            }`}>
                              Strength: <span className="text-black">{strength > 0 ? strengthLabels[strength - 1] : 'Too Short'}</span>
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    <Button className="w-full bg-black text-white hover:bg-gray-800 h-11 rounded-xl font-semibold tracking-wide transition-all shadow-lg shadow-black/5">
                      {view === 'signup' ? `SIGN UP AS ${role.toUpperCase()}` : 'SIGN IN'}
                    </Button>

                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t border-gray-100" />
                      </div>
                      <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-white px-2 text-gray-400 font-medium">Or continue with</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <Button variant="outline" className="h-11 rounded-xl border-gray-100 bg-white/50 hover:bg-gray-50 transition-colors">
                        <Chrome className="mr-2 h-4 w-4" />
                        Google
                      </Button>
                      <Button variant="outline" className="h-11 rounded-xl border-gray-100 bg-white/50 hover:bg-gray-50 transition-colors">
                        <Apple className="mr-2 h-4 w-4" />
                        Apple
                      </Button>
                    </div>
                  </CardContent>
                  <div className="px-6 pb-8 text-center text-sm text-gray-500">
                    {view === 'signup' ? 'Already have an account?' : "Don't have an account?"}{' '}
                    <button 
                      onClick={handleToggleView}
                      className="font-semibold text-black hover:underline cursor-pointer"
                    >
                      {view === 'signup' ? 'Sign in' : 'Create one'}
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </Card>
            
            <p className="mt-8 text-center text-xs leading-relaxed text-gray-400">
              By clicking continue, you agree to our{' '}
              <a href="#" className="underline underline-offset-4 hover:text-black">Terms of Service</a> and{' '}
              <a href="#" className="underline underline-offset-4 hover:text-black">Privacy Policy</a>.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
