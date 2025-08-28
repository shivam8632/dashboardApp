"use client";
import { useRouter } from 'next/navigation';
import { Card, CardContent, TextField, Button, Typography } from '@mui/material';

export default function LoginPage() {
  const router = useRouter();
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/dashboard');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-sky-50 to-indigo-50 p-4">
      <Card className="w-full max-w-md shadow-xl">
        <div className="h-2 bg-indigo-400 rounded-t-md"></div>
        <CardContent className='relative mt-4 bg-white shadow-md sm:rounded-lg text-left'>
          <Typography variant="h5" className="text-center text-2xl font-light pb-4">Sign in</Typography>
          <form onSubmit={handleLogin} className="flex flex-col gap-y-4">
            <TextField label="Email" type="email" required fullWidth className='border w-full px-3 py-5 mt-2 hover:outline-none focus:outline-none focus:ring-1 focus:ring-indigo-600 rounded-md' />
            <TextField label="Password" type="password" required fullWidth className='border w-full px-3 py-5 mt-2 hover:outline-none focus:outline-none focus:ring-1 focus:ring-indigo-600 rounded-md' />
            <div className="flex justify-between items-baseline">
              <Button type="submit" variant="contained" className='mt-4 bg-primary-alt text-white py-2 px-6 rounded-lg hover:bg-indigo-600'>Sign In</Button>
              <a href="#" className="text-sm hover:underline">Forgot password?</a>
            </div>
            
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
