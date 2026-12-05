import { auth, signIn, signOut } from '@/auth';

const orgs = ['LSPD', 'RCSD', 'LVPD', 'FBI'];
export default async function Home() {
  const session = await auth();
  return <main className="shell">
    <header><div className="mark">MJU</div><div><p className="eyebrow">FLIN ROLEPLAY</p><h1>MINISTRY OF JUSTICE</h1></div><span className="status">PORTAL</span></header>
    <section className="hero"><p className="eyebrow">SECURE ORGANIZATION WORKSPACE</p><h2>Единый портал<br/><em>Министерства юстиции</em></h2><p className="lead">Рабочее пространство для руководства и сотрудников государственных организаций FLIN RP.</p>
    {session?.user ? <div className="panel"><p>Вы вошли как <b>{session.user.name || session.user.email}</b></p><p className="muted">Доступ: {(session.user as typeof session.user & {role?:string}).role || 'UNASSIGNED'}</p><form action={async()=>{'use server'; await signOut({redirectTo:'/'});}}><button className="button secondary">Выйти</button></form></div> : <form action={async()=>{'use server'; await signIn('discord',{redirectTo:'/'});}}><button className="button">Продолжить через Discord</button></form>}
    </section>
    <section><div className="section-head"><p className="eyebrow">DEPARTMENTS</p><h3>Организации портала</h3></div><div className="grid">{orgs.map((o,i)=><article className="org" key={o}><span>0{i+1}</span><h4>{o}</h4><p>Служебный кабинет организации</p></article>)}</div></section>
    <footer>FLIN RP · MJU PORTAL <span>Доступ предоставляется уполномоченным руководством</span></footer>
  </main>;
}
