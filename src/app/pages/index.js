import { useRouter } from 'next/router';
import { Card, CardContent, TextField, Button, Typography } from '@mui/material';

export default function Login() {
  const router = useRouter();
  const handleLogin = (e) => {
    e.preventDefault();
    router.push('/dashboard');
  };
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-sky-50 to-indigo-50 p-4">
      <Card className="w-full max-w-md shadow-xl">
        <CardContent>
          <Typography variant="h5" className="text-center mb-4">Sign in</Typography>
          <form onSubmit={handleLogin} className="space-y-4">
            <TextField label="Email" type="email" required fullWidth />
            <TextField label="Password" type="password" required fullWidth />
            <Button type="submit" variant="contained" fullWidth>Sign In</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
