// Accessibility is independent of navigation and authentication.
import('./accessibility-core.js').catch(error => console.error('Accessibility setup failed', error));
(() => {
  const root = location.pathname.includes('/YR5/') ? '../' : '';
  // Every timed activity uses this palette, including dynamically mounted tests.
  const timerStyle = document.createElement('link');
  timerStyle.rel = 'stylesheet';
  timerStyle.href = root + 'css/test-timers.css?v=1';
  if (!document.querySelector('link[href*="test-timers.css"]')) document.head.append(timerStyle);
  const main = document.querySelector('main');
  const pageName = location.pathname.split('/').pop() || 'index.html';

  if (pageName === 'selective-practice.html') {
    ['css/selective-color.css', 'css/vocab-learn.css', 'css/writing-workshop.css'].forEach((href) => {
      if (document.querySelector(`link[href*="${href.split('/').pop()}"]`)) return;
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = `${root}${href}`;
      document.head.appendChild(link);
    });
    ['js/selective-writing-vocab-bank.js?v=practice-d1e6b38cc5', 'js/selective-writing-workshop.js', 'js/selective-writing-boot.js', 'js/selective-writing-punct-help.js', 'js/selective-writing-save.js'].forEach((src) => {
      if (document.querySelector(`script[src*="${src.split('/').pop()}"]`)) return;
      const s = document.createElement('script');
      s.src = `${root}${src}`;
      document.body.appendChild(s);
    });
  }

  if (main && !main.id) main.id = 'main-content';

  const localSessionKey = 'skillupLocalSession';
  const labels = { parent: 'Parent', teacher: 'Teacher', student: 'Student', admin: 'Master Admin' };

  const renderAccountNav = async (session) => {
    if (!session?.fullName) return;
    const name = String(session.fullName).trim();
    const role = labels[session.role] || 'Account';
    const dashboardHref = root + (session.role === 'admin' ? 'masteradmin.html' : 'dashboard.html');
    const {drawAvatar} = await import(new URL(root+'js/profile-avatar.js',location.href).href);
    // Reuse one verified account control even when a lesson replaces its header.
    const actions = document.createElement('div');
    actions.className = 'nav-actions verified-account';
    actions.innerHTML = `
      <details class="account-dropdown"><summary><span class="avatar-circle" aria-hidden="true"></span><span class="account-identity"><strong></strong><small>${role}</small></span></summary>
      <div class="account-options"><a href="${dashboardHref}">${role} dashboard</a><button type="button" class="site-signout">Sign out</button></div></details>`;
    actions.querySelector('strong').textContent=name;
    drawAvatar(actions.querySelector('.avatar-circle'),session.avatar,name);
    const menu=actions.querySelector('details');
    function attach() {
      // Reading can prepend a new toolbar while leaving its old header hidden.
      const header = document.querySelector('body > header.rs-top') ||
        document.querySelector('body > header, #lesson header');
      if (!header || header.contains(actions)) return;
      const login = header.querySelector('a[href^="sign-in.html"]');
      const slot = header.querySelector('.nav-actions') || login?.closest('.auth');
      if (!slot && !login) return;
      if (!document.querySelector('link[href*="account-menu.css"]')) {
        const style = document.createElement('link');
        style.rel = 'stylesheet';
        style.href = root + 'css/account-menu.css?v=menus2';
        document.head.append(style);
      }
      menu.open = false;
      header.querySelector('.rs-menu > a[href="dashboard.html"]')?.remove();
      (slot || login).replaceWith(actions);
    }
    const watch = new MutationObserver(attach);
    watch.observe(document.body, {childList:true});
    for (const area of document.querySelectorAll('body > header, #lesson')) {
      watch.observe(area, {childList:true, subtree:true});
    }
    attach();
    menu.addEventListener('toggle', () => {
      if (menu.open && menu.closest('.as-mobile-panel, .rs-menu')) {
        menu.querySelector('.account-options').scrollIntoView({block:'nearest'});
      }
    });
    function dismiss(event) {
      if (menu.open && !menu.contains(event.target)) menu.open = false;
    }
    document.addEventListener('click', dismiss, true);
    document.addEventListener('touchstart', dismiss, {capture:true, passive:true});
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || !menu.open) return;
      event.preventDefault();
      event.stopPropagation();
      menu.open = false;
      menu.querySelector('summary').focus();
    }, true);
    const signOut = actions.querySelector('.site-signout');
    signOut?.addEventListener('click', async event => {
      event.preventDefault();
      if(signOut.disabled)return;
      signOut.disabled=true;
      const oldLabel=signOut.textContent;
      signOut.textContent='Signing out…';
      try {
        const moduleUrl = new URL(`${root}js/supabase-client.js?v=20260927`, location.href).href;
        const client = await import(moduleUrl);
        if (client.supabase) {
          const {error}=await client.supabase.auth.signOut({scope:'local'});
          if(error)throw error;
        }
        localStorage.removeItem(localSessionKey);
      } catch {
        signOut.disabled=false;
        signOut.textContent=oldLabel;
        let notice=actions.querySelector('.signout-notice');
        if(!notice){notice=document.createElement('p');notice.className='signout-notice';notice.setAttribute('role','alert');actions.appendChild(notice);}
        notice.textContent='Sign-out could not be confirmed. Please retry before leaving a shared device.';
        return;
      }
      location.reload();
    });
  };




  // Supabase sessions are persistent across pages. Read them when the real
  // account service is configured, without blocking the public learning page.
  try {
    const moduleUrl = new URL(`${root}js/supabase-client.js?v=20260927`, location.href).href;
    import(moduleUrl).then(async client => {
      if (!client.supabase) return;
      import(new URL(root+'js/learning-signals.js?v=1',location.href).href)
        .then(m=>m.installSignals(client.supabase)).catch(()=>{});
      const {applyEducationPathways}=await import(new URL(root+'js/education-pathways.js?v=writing1',location.href).href);
      let generation=0;
      const display=user=>{
        const free=!user || user.app_metadata?.plan==='free';
        applyEducationPathways(user?.user_metadata,free);
      };
      client.supabase.auth.onAuthStateChange?.((event,current)=>{
        if(['SIGNED_OUT','SIGNED_IN','USER_UPDATED'].includes(event)){
          generation++;
          display(current?.user);
        }
      });
      const before=generation;
      const { data, error } = await client.supabase.auth.getUser();
      if (error || !data?.user) return;
      const session = {user:data.user};
      if(before===generation)display(session.user);
      const profile = await client.getProfile(session.user.id).catch(() => null);
      if (!profile || profile.status !== 'active') return;
      const isAdmin = ['admin','masteradmin'].includes(session.user.app_metadata?.role)
        && profile.role === 'admin' && profile.status === 'active';
      const role = isAdmin ? 'admin' : profile.role === 'admin' ? 'account' : profile.role;
      // Skip the public introduction when the current session is already verified.
      if (['index.html', '', 'subject.html'].includes(pageName)) {
        const destination = isAdmin ? 'masteradmin.html' : 'dashboard.html';
        for (const link of document.querySelectorAll('a[href="students.html"],a[href="parents.html"],a[href="teachers.html"]')) {
          link.href = destination;
        }
      }
      await renderAccountNav({ fullName: profile.full_name || session.user.email, role, avatar: role === 'student' ? session.user.user_metadata?.learner_avatar : null });
    }).catch(() => {});
  } catch {}
})();

