import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { getMongoDb, stableDocumentId } from '@/lib/mongodb';
import { isAdminEmail, isDashboardRole } from '@/lib/auth-roles';
import { verifyPassword } from '@/lib/password';

export const { handlers, auth, signIn, signOut } = NextAuth({
  pages: {
    signIn: '/login',
  },
  session: {
    strategy: 'jwt',
  },
  providers: [
    Credentials({
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const email = typeof credentials.email === 'string'
          ? credentials.email.trim().toLowerCase()
          : '';
        const password = typeof credentials.password === 'string'
          ? credentials.password
          : '';

        if (!email || !password || password.length > 128) return null;

        const account = await (await getMongoDb()).collection('users').findOne<{
          _id: string;
          email: string;
          name?: string;
          passwordHash: string;
          role: string;
        }>({ _id: stableDocumentId(email) });

        if (!account || !await verifyPassword(password, account.passwordHash)) {
          return null;
        }

        const role = isAdminEmail(account.email)
          ? 'admin'
          : isDashboardRole(account.role) && account.role !== 'admin'
            ? account.role
            : 'customer';

        return {
          id: account._id,
          email: account.email,
          name: account.name ?? account.email,
          role,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role ?? 'customer';
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = typeof token.id === 'string' ? token.id : '';
        const role = typeof token.role === 'string' ? token.role : null;
        session.user.role = isDashboardRole(role) ? role : 'customer';
      }

      return session;
    },
  },
});
