import 'next-auth';
import type { DefaultSession } from 'next-auth';

declare module 'next-auth' {
  interface User {
    role?: 'customer' | 'merchant' | 'admin';
  }

  interface Session {
    user: {
      id: string;
      role: 'customer' | 'merchant' | 'admin';
    } & DefaultSession['user'];
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id?: string;
    role?: 'customer' | 'merchant' | 'admin';
  }
}
