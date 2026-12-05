import NextAuth from 'next-auth';
import Discord from 'next-auth/providers/discord';

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [Discord],
  session: { strategy: 'jwt' },
  callbacks: {
    async jwt({ token }) {
      const watcherIds = (process.env.MJU_WATCHER_DISCORD_IDS || '').split(',').map(x => x.trim()).filter(Boolean);
      if (token.sub && watcherIds.includes(token.sub)) (token as typeof token & { role?: string }).role = 'MJU_WATCHER';
      return token;
    },
    async session({ session, token }) {
      if (session.user) (session.user as typeof session.user & { role?: string }).role = String((token as typeof token & { role?: string }).role || 'UNASSIGNED');
      return session;
    }
  }
});
