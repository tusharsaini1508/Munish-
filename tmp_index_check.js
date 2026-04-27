
// ============================================================
// DATA STORE (localStorage based)
// ============================================================
const DB = {
  get: (key, def) => { try { const v = localStorage.getItem('ohub_'+key); return v ? JSON.parse(v) : def; } catch(e){ return def; } },
  set: (key, val) => { try { localStorage.setItem('ohub_'+key, JSON.stringify(val)); } catch(e){} },
};

const THEMES = {
  midnight: { label:'Midnight', bg:'#0a0c10', bg2:'#0f1218', bg3:'#161b24', bg4:'#1c2330', border:'#252d3d', border2:'#2e3850', accent:'#3b82f6', accent2:'#60a5fa', accent3:'#1d4ed8', gold:'#f59e0b', gold2:'#fbbf24', green:'#10b981', green2:'#34d399', red:'#ef4444', red2:'#f87171', purple:'#8b5cf6', purple2:'#a78bfa', orange:'#f97316', text:'#e2e8f0', text2:'#94a3b8', text3:'#64748b', text4:'#475569' },
  ocean: { label:'Ocean', bg:'#07141d', bg2:'#0c1d2a', bg3:'#112838', bg4:'#173245', border:'#224155', border2:'#2d5570', accent:'#0ea5e9', accent2:'#38bdf8', accent3:'#0284c7', gold:'#f59e0b', gold2:'#fbbf24', green:'#14b8a6', green2:'#5eead4', red:'#ef4444', red2:'#f87171', purple:'#6366f1', purple2:'#a5b4fc', orange:'#fb7185', text:'#e0f2fe', text2:'#a5c7da', text3:'#6e93a8', text4:'#4e7284' },
  emerald: { label:'Emerald', bg:'#071510', bg2:'#0b1d17', bg3:'#11271f', bg4:'#173126', border:'#244235', border2:'#2e5645', accent:'#10b981', accent2:'#34d399', accent3:'#059669', gold:'#f59e0b', gold2:'#facc15', green:'#22c55e', green2:'#86efac', red:'#ef4444', red2:'#fca5a5', purple:'#8b5cf6', purple2:'#c4b5fd', orange:'#fb923c', text:'#ecfdf5', text2:'#b7d7c8', text3:'#7ea391', text4:'#537566' },
  sunset: { label:'Sunset', bg:'#1a0d0b', bg2:'#241311', bg3:'#321b17', bg4:'#41231d', border:'#5a342a', border2:'#78473a', accent:'#f97316', accent2:'#fb923c', accent3:'#ea580c', gold:'#f59e0b', gold2:'#fde68a', green:'#22c55e', green2:'#86efac', red:'#ef4444', red2:'#fca5a5', purple:'#ec4899', purple2:'#f9a8d4', orange:'#fb7185', text:'#fff7ed', text2:'#f5c9ad', text3:'#d19a77', text4:'#9f6d4f' },
  graphite: { label:'Graphite', bg:'#111315', bg2:'#171a1d', bg3:'#20252a', bg4:'#2a3138', border:'#343b44', border2:'#46505c', accent:'#9ca3af', accent2:'#d1d5db', accent3:'#6b7280', gold:'#eab308', gold2:'#fde047', green:'#22c55e', green2:'#86efac', red:'#ef4444', red2:'#fca5a5', purple:'#a855f7', purple2:'#d8b4fe', orange:'#fb923c', text:'#f3f4f6', text2:'#c5cad3', text3:'#9198a3', text4:'#69727f' },
  royal: { label:'Royal', bg:'#120d1f', bg2:'#1a1430', bg3:'#241d42', bg4:'#30285a', border:'#40366f', border2:'#5c4d99', accent:'#7c3aed', accent2:'#a78bfa', accent3:'#6d28d9', gold:'#f59e0b', gold2:'#fcd34d', green:'#10b981', green2:'#6ee7b7', red:'#ef4444', red2:'#fca5a5', purple:'#8b5cf6', purple2:'#c4b5fd', orange:'#fb7185', text:'#f5f3ff', text2:'#cbc2ea', text3:'#988dbb', text4:'#746896' },
  rose: { label:'Rose', bg:'#1a0d14', bg2:'#24111c', bg3:'#331826', bg4:'#421f31', border:'#592a42', border2:'#7a3c5c', accent:'#ec4899', accent2:'#f472b6', accent3:'#db2777', gold:'#f59e0b', gold2:'#fcd34d', green:'#10b981', green2:'#6ee7b7', red:'#ef4444', red2:'#fda4af', purple:'#8b5cf6', purple2:'#c4b5fd', orange:'#fb7185', text:'#fff1f6', text2:'#f0bfd0', text3:'#c8889f', text4:'#976479' },
  aurora: { label:'Aurora', bg:'#071316', bg2:'#0c1b21', bg3:'#13252d', bg4:'#1a313a', border:'#26424b', border2:'#36606b', accent:'#06b6d4', accent2:'#67e8f9', accent3:'#0891b2', gold:'#f59e0b', gold2:'#fcd34d', green:'#22c55e', green2:'#86efac', red:'#ef4444', red2:'#fca5a5', purple:'#14b8a6', purple2:'#99f6e4', orange:'#fb923c', text:'#ecfeff', text2:'#b7d9dc', text3:'#7ea7ac', text4:'#5c7b80' },
  sand: { label:'Sand', bg:'#1c1710', bg2:'#272117', bg3:'#342c20', bg4:'#43392a', border:'#5d503e', border2:'#7e6d57', accent:'#d97706', accent2:'#f59e0b', accent3:'#b45309', gold:'#fbbf24', gold2:'#fde68a', green:'#65a30d', green2:'#bef264', red:'#dc2626', red2:'#fca5a5', purple:'#7c3aed', purple2:'#c4b5fd', orange:'#ea580c', text:'#fffbeb', text2:'#e3d6b5', text3:'#b8a781', text4:'#84755b' },
  mint: { label:'Mint', bg:'#091411', bg2:'#101d19', bg3:'#172822', bg4:'#1e332c', border:'#2a453b', border2:'#3a6252', accent:'#14b8a6', accent2:'#5eead4', accent3:'#0f766e', gold:'#eab308', gold2:'#fde047', green:'#22c55e', green2:'#86efac', red:'#ef4444', red2:'#fca5a5', purple:'#3b82f6', purple2:'#93c5fd', orange:'#fb923c', text:'#ecfdf5', text2:'#bbd9cd', text3:'#86a89a', text4:'#5f7e72' }
};

// ============================================================
// INITIAL DATA SETUP
// ============================================================
function initDB() {
  // Admin user (always exists)
  let users = DB.get('users', null);
  if (!users) {
    users = [
      { id:'u_admin', name:'Sukhpreet Singh', email:'sukhpreet22@gmail.com', password:'Skill#4343', role:'admin', dept:'All', phone:'9999999999', status:'active', createdAt: new Date().toISOString(), managerId: null, avatar:'SS', color:'#f59e0b' },
      { id:'u_mgr1', name:'Ilayaraja S', email:'ilayaraja@msme.in', password:'Mgr@1234', role:'manager', dept:'HP North', phone:'9800000001', status:'active', createdAt: new Date().toISOString(), managerId:'u_admin', avatar:'IS', color:'#3b82f6' },
      { id:'u_ex1', name:'Ravi Kumar', email:'ravi@msme.in', password:'Ex@1234', role:'executive', dept:'Baddi', phone:'9800000002', status:'active', createdAt: new Date().toISOString(), managerId:'u_mgr1', avatar:'RK', color:'#10b981' },
      { id:'u_ex2', name:'Priya Sharma', email:'priya@msme.in', password:'Ex@1234', role:'executive', dept:'Una', phone:'9800000003', status:'active', createdAt: new Date().toISOString(), managerId:'u_mgr1', avatar:'PS', color:'#8b5cf6' },
    ];
    DB.set('users', users);
  }
  // Opportunities
  if (!DB.get('opportunities', null)) {
    DB.set('opportunities', INITIAL_OPPS.map((o, i) => ({
      ...o, id:'opp_'+(i+1), createdAt: new Date().toISOString(), createdBy:'u_ex1', updatedAt: new Date().toISOString(), notes:[], history:[{action:'Created', by:'u_ex1', at: new Date().toISOString()}]
    })));
  }
  if (!DB.get('approvals', null)) DB.set('approvals', []);
  if (!DB.get('targets', null)) DB.set('targets', []);
  if (!DB.get('gsConfig', null)) DB.set('gsConfig', { ...GS_CONFIG_DEFAULTS });
  if (!DB.get('pendingUsers', null)) DB.set('pendingUsers', []);
}

// ============================================================
// INITIAL OPPORTUNITIES DATA
// ============================================================
const INITIAL_OPPS = [
  {opp_no:1,source:'Ilayaraja S',msme:'Vishwakarma Industries',supplier_name:'',district:'Baddi',location:'Nalagarh',description:'Laminar Flow CFD Simulation',technology:'CFD',contact_name:'Sh. Arun',email:'arunshukla@vishwakarmaindustry.in',phone:'9882290385',site_alignment:'Yes',estimation_type:'Supplier',proposal_amount:180000,proposal_status:'Proposal Sent',final_alignment:'Yes',po_status:'PO not received',completion_date:'',completion_status:'',payment_status:''},
  {opp_no:2,source:'Ilayaraja S',msme:'Superlative',supplier_name:'',district:'Solan',location:'Parwanoo',description:'ERP',technology:'ERP',contact_name:'Sh. Chakshoo',email:'chakshoo@seplasia.in',phone:'9816999006',site_alignment:'Yes',estimation_type:'MBI',proposal_amount:253500,proposal_status:'Proposal Sent',final_alignment:'Followups',po_status:'PO to be received',completion_date:'30/Apr/26',completion_status:'WIP',payment_status:'WIP'},
  {opp_no:3,source:'Ilayaraja S',msme:'Superlative',supplier_name:'',district:'Solan',location:'Parwanoo',description:'Auto Fabric Pulling & Cutting without edge threads',technology:'Industry Automation & SPM',contact_name:'Sh. Chakshoo',email:'chakshoo@seplasia.in',phone:'9816999006',site_alignment:'Yes',estimation_type:'MBI',proposal_amount:0,proposal_status:'Proposal Declined',final_alignment:'Followups',po_status:'PO not received',completion_date:'',completion_status:'',payment_status:''},
  {opp_no:4,source:'Ilayaraja S',msme:'Superlative',supplier_name:'',district:'Solan',location:'Parwanoo',description:'Auto Profile cutting and maximum utilization of fabric and time',technology:'Industry Automation & SPM',contact_name:'Sh. Chakshoo',email:'chakshoo@seplasia.in',phone:'9816999006',site_alignment:'Yes',estimation_type:'MBI',proposal_amount:0,proposal_status:'Proposal Declined',final_alignment:'Followups',po_status:'PO not received',completion_date:'',completion_status:'',payment_status:''},
  {opp_no:5,source:'Ilayaraja S',msme:'Superlative',supplier_name:'',district:'Solan',location:'Parwanoo',description:'Auto Edge thread removal Machine',technology:'Industry Automation & SPM',contact_name:'Sh. Chakshoo',email:'chakshoo@seplasia.in',phone:'9816999006',site_alignment:'Yes',estimation_type:'MBI',proposal_amount:0,proposal_status:'Proposal Declined',final_alignment:'Followups',po_status:'PO not received',completion_date:'',completion_status:'',payment_status:''},
  {opp_no:14,source:'Ilayaraja S',msme:'Leo Packaging',supplier_name:'',district:'Baddi',location:'Baddi',description:'AI Vision Quality Check',technology:'Artificial Intelligence',contact_name:'Sh. Varun',email:'varun.rao@leogroup.co.in',phone:'9915000007',site_alignment:'Yes',estimation_type:'MBI',proposal_amount:500000,proposal_status:'Proposal Sent',final_alignment:'Followups',po_status:'Proposal Rejected',completion_date:'',completion_status:'',payment_status:''},
  {opp_no:21,source:'Ilayaraja S',msme:'Vishwakarma Industries',supplier_name:'',district:'Baddi',location:'Nalagarh',description:'Isolator Auto-Door Concept',technology:'',contact_name:'Sh. Arun',email:'arunshukla@vishwakarmaindustry.in',phone:'9882290385',site_alignment:'Yes',estimation_type:'MBI',proposal_amount:0,proposal_status:'Proposal Not Sent',final_alignment:'Followups',po_status:'PO to be received',completion_date:'28-Mar-26',completion_status:'WIP',payment_status:'TBD'},
  {opp_no:25,source:'Ilayaraja S',msme:'Sapiens Pharma',supplier_name:'',district:'Baddi',location:'Nalagarh',description:'Inventory Management System',technology:'',contact_name:'TBD',email:'',phone:'',site_alignment:'Yes',estimation_type:'MBI',proposal_amount:0,proposal_status:'POC Done',final_alignment:'Followups',po_status:'PoC - FoC',completion_date:'28-Mar-26',completion_status:'WIP',payment_status:'TBD'},
  {opp_no:26,source:'Ilayaraja S',msme:'Aryan Biological',supplier_name:'',district:'Solan',location:'Parwanoo',description:'Fire Management System',technology:'',contact_name:'TBD',email:'aryanabc98@yahoo.co.in',phone:'',site_alignment:'Yes',estimation_type:'MBI',proposal_amount:181574,proposal_status:'Proposal Sent',final_alignment:'Followups',po_status:'PO to be received',completion_date:'28-Mar-26',completion_status:'',payment_status:''},
  {opp_no:30,source:'Ilayaraja S',msme:'Cremica',supplier_name:'',district:'Una',location:'Tahliwal',description:'AI Vision-Based Fruit Defect Detection System with Conveyor Interlock',technology:'Artificial Intelligence',contact_name:'Mr. Arun',email:'arun.talwar@cremica.com',phone:'9318886232',site_alignment:'Yes',estimation_type:'MBI',proposal_amount:275000,proposal_status:'Proposal Sent',final_alignment:'Followups',po_status:'PO to be received',completion_date:'',completion_status:'',payment_status:''},
  {opp_no:48,source:'Ilayaraja S',msme:'TMPL Tigaksha Metallics pvt ltd',supplier_name:'',district:'Una',location:'Gagret',description:'Single-station in-line AI vision dimensional inspection system',technology:'Ai+IIOT',contact_name:'Mr Rakesh Sharma',email:'rk.sharma@tigakshametallics.com',phone:'9805964317',site_alignment:'Yes',estimation_type:'MBI',proposal_amount:250000,proposal_status:'Proposal Sent',final_alignment:'Followups',po_status:'PO to be received',completion_date:'',completion_status:'',payment_status:''},
  {opp_no:65,source:'Ilayaraja S',msme:'Magic Blades pvt ltd',supplier_name:'',district:'Una',location:'Gagret',description:'AI-driven temperature control in its induction furnace',technology:'Artificial Intelligence',contact_name:'Tarun Bedi',email:'info@magicblades.in',phone:'9310214170',site_alignment:'Yes',estimation_type:'MBI',proposal_amount:180000,proposal_status:'Proposal Sent',final_alignment:'Followups',po_status:'PO to be received',completion_date:'',completion_status:'',payment_status:''},
  {opp_no:74,source:'Ilayaraja S',msme:'Nature Agro Foods',supplier_name:'',district:'Una',location:'Tahliwal',description:'Modified Rotary Blade Chilli Stem Cutter',technology:'Automation',contact_name:'Mr Anand',email:'anand.naturepride@gmail.com',phone:'9041060069',site_alignment:'Yes',estimation_type:'MBI',proposal_amount:75000,proposal_status:'Proposal Sent',final_alignment:'Followups',po_status:'PO to be received',completion_date:'',completion_status:'',payment_status:''},
  {opp_no:86,source:'Ilayaraja S',msme:'Nisha Enterprises',supplier_name:'',district:'Una',location:'Tahliwal',description:'Attack the defect at source: Mold flow analysis, AI Quality Check for inner flash',technology:'Artificial Intelligence',contact_name:'Ayush Sharma',email:'ayushsharma777777@gmail.com',phone:'8219661162',site_alignment:'Yes',estimation_type:'MBI',proposal_amount:150000,proposal_status:'Proposal Sent',final_alignment:'Followups',po_status:'PO to be received',completion_date:'',completion_status:'',payment_status:''},
  {opp_no:90,source:'Ilayaraja S',msme:'Fine Switches',supplier_name:'',district:'Una',location:'Tahliwal',description:'3 types of 1sq mm copper wire extraction machine - Mechanical',technology:'Automation',contact_name:'Mr Nabin',email:'nabin.adhikari@fineswitches.com',phone:'9816630257',site_alignment:'Yes',estimation_type:'MBI',proposal_amount:67200,proposal_status:'Proposal Sent',final_alignment:'Followups',po_status:'PO to be received',completion_date:'',completion_status:'',payment_status:''},
  {opp_no:94,source:'Ilayaraja S',msme:'Appaswamy',supplier_name:'',district:'Baddi',location:'Baddi',description:'Smart packaging cell with robotics + vision intelligence',technology:'Ai+Robotics',contact_name:'',email:'',phone:'',site_alignment:'Yes',estimation_type:'MBI',proposal_amount:450000,proposal_status:'Proposal Sent',final_alignment:'Followups',po_status:'PO to be received',completion_date:'',completion_status:'',payment_status:''},
  {opp_no:99,source:'Ilayaraja S',msme:'Gopal Life Science',supplier_name:'',district:'Baddi',location:'Baddi',description:'Fully automated feeding system for continuous aligned flow',technology:'Automation',contact_name:'',email:'',phone:'',site_alignment:'Yes',estimation_type:'MBI',proposal_amount:50000,proposal_status:'Proposal Sent',final_alignment:'Followups',po_status:'PO to be received',completion_date:'',completion_status:'',payment_status:''},
  {opp_no:102,source:'Ilayaraja S',msme:'Lotus Herbals Colours',supplier_name:'',district:'Baddi',location:'Baddi',description:'Fully automated jar fill, cap and tighten system',technology:'Automation',contact_name:'',email:'',phone:'',site_alignment:'Yes',estimation_type:'MBI',proposal_amount:364000,proposal_status:'Proposal Sent',final_alignment:'Followups',po_status:'PO to be received',completion_date:'',completion_status:'',payment_status:''},
  {opp_no:110,source:'Ilayaraja S',msme:'ESME Baddi Unit',supplier_name:'',district:'Baddi',location:'Baddi',description:'Automation of sindhur stick counting, placement, and packing',technology:'Automation',contact_name:'',email:'',phone:'',site_alignment:'No',estimation_type:'MBI',proposal_amount:0,proposal_status:'Proposal Not Sent',final_alignment:'Followups',po_status:'PO to be received',completion_date:'',completion_status:'',payment_status:''},
];

// ============================================================
// AUTH STATE
// ============================================================
let currentUser = null;

async function doLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const pass = document.getElementById('loginPass').value;
  const errEl = document.getElementById('loginError');
  errEl.style.display = 'none';

  // Try server login first (Neon via Vercel). Falls back to local DB if server is unavailable.
  try {
    const resp = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password: pass })
    });
    const data = await resp.json();
    if (!resp.ok) {
      // show server-side error
      errEl.textContent = data?.error || data?.message || 'Invalid credentials or account not yet approved.';
      errEl.style.display = 'flex';
      return;
    }
    // Save token locally for subsequent authenticated requests
    DB.set('authToken', data.token);

    // Keep a local copy of the user for UI compatibility
    const users = DB.get('users', []);
    const idx = users.findIndex(u => u.id === data.user.id);
    if (idx >= 0) users[idx] = data.user; else users.push(data.user);
    DB.set('users', users);

    currentUser = data.user;
    DB.set('session', data.user.id);
    launchApp();
    return;
  } catch (e) {
    // server not reachable — fall back to local auth (existing behavior)
    console.warn('Server login failed, falling back to local auth', e);
  }

  // Local fallback (legacy)
  const users = DB.get('users', []);
  const user = users.find(u => u.email === email && u.password === pass && u.status === 'active');
  if (!user) {
    errEl.textContent = 'Invalid credentials or account not yet approved.';
    errEl.style.display = 'flex';
    return;
  }
  currentUser = user;
  DB.set('session', user.id);
  launchApp();
}

async function doRegister() {
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const pass = document.getElementById('regPass').value;
  const phone = document.getElementById('regPhone').value.trim();
  const role = document.getElementById('regRole').value;
  const dept = document.getElementById('regDept').value.trim();
  const errEl = document.getElementById('registerError');
  errEl.style.display = 'none';
  if (!name || !email || !pass) { errEl.textContent='Please fill all required fields.'; errEl.style.display='flex'; return; }

  try {
    const resp = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password: pass, phone, role, dept })
    });
    const data = await resp.json();
    if (!resp.ok) {
      errEl.textContent = data?.error || data?.message || 'Registration failed.';
      errEl.style.display = 'flex';
      return;
    }

    // add pending user locally so admin UI shows the request (keeps legacy behavior)
    const pending = DB.get('pendingUsers', []);
    pending.push({ id: data.user.id, name: data.user.name, email: data.user.email, status: data.user.status, requestedAt: data.user.created_at, avatar: data.user.avatar, color: data.user.color });
    DB.set('pendingUsers', pending);

    showToast('Registration request submitted. Awaiting admin approval.', 'success');
    showLoginForm();
    return;
  } catch (e) {
    console.warn('Server register failed, falling back to local flow', e);
  }

  // Local fallback (legacy)
  const users = DB.get('users', []);
  if (users.find(u=>u.email===email)) { errEl.textContent='Email already exists.'; errEl.style.display='flex'; return; }
  const pending = DB.get('pendingUsers', []);
  if (pending.find(u=>u.email===email)) { errEl.textContent='Request already submitted.'; errEl.style.display='flex'; return; }
  const req = { id:'req_'+Date.now(), name, email, password:pass, phone, role, dept, status:'pending', requestedAt: new Date().toISOString(), avatar:name.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2), color:randomColor() };
  pending.push(req);
  DB.set('pendingUsers', pending);
  showToast('Registration request submitted. Awaiting admin approval.', 'success');
  showLoginForm();
}

function showLoginForm() { document.getElementById('loginForm').style.display=''; document.getElementById('registerForm').style.display='none'; }
function showRegisterForm() { document.getElementById('loginForm').style.display='none'; document.getElementById('registerForm').style.display=''; }

function doLogout() {
  currentUser = null;
  DB.set('session', null);
  document.getElementById('app').style.display = 'none';
  document.getElementById('authScreen').style.display = 'flex';
  showLoginForm();
}

function checkSession() {
  const sid = DB.get('session', null);
  if (sid) {
    const users = DB.get('users', []);
    const user = users.find(u => u.id === sid && u.status === 'active');
    if (user) { currentUser = user; return true; }
  }
  return false;
}

// ============================================================
// APP LAUNCH
// ============================================================
function launchApp() {
  document.getElementById('authScreen').style.display = 'none';
  document.getElementById('app').style.display = 'block';
  updateSidebarUser();
  buildSidebar();
  navigateTo('dashboard');
}

function updateSidebarUser() {
  document.getElementById('sidebarUserName').textContent = currentUser.name;
  document.getElementById('sidebarUserEmail').textContent = currentUser.email;
  const av = document.getElementById('sidebarAvatar');
  av.textContent = currentUser.avatar;
  av.style.background = currentUser.color || 'var(--accent3)';
  const rb = document.getElementById('sidebarRoleBadge');
  rb.textContent = currentUser.role.charAt(0).toUpperCase()+currentUser.role.slice(1);
  rb.className = 'role-badge role-'+currentUser.role;
}

function buildSidebar() {
  const nav = document.getElementById('sidebarNav');
  const role = currentUser.role;
  const pending = DB.get('pendingUsers', []).filter(u=>u.status==='pending').length;
  const pendApprovals = DB.get('approvals', []).filter(a=>a.status==='pending' && canApprove(a)).length;

  let items = [];
  items.push({ section:'Main' });
  items.push({ id:'dashboard', icon:'⬡', label:'Dashboard' });
  items.push({ id:'opportunities', icon:'◈', label:'Opportunities' });
  if (role==='executive') items.push({ id:'submit_opportunity', icon:'✦', label:'Submit Opportunity' });
  items.push({ id:'approvals', icon:'✔', label:'Approvals', badge: pendApprovals > 0 ? pendApprovals : 0 });
  items.push({ section:'Performance' });
  items.push({ id:'targets', icon:'◎', label:'Targets & Goals' });
  if (role === 'admin' || role === 'manager') items.push({ id:'team', icon:'◉', label:'My Team' });
  if (role === 'admin') {
    items.push({ section:'Administration' });
    items.push({ id:'users', icon:'⬟', label:'User Management', badge: pending > 0 ? pending : 0 });
    items.push({ id:'settings', icon:'⚙', label:'Settings' });
  }

  nav.innerHTML = items.map(item => {
    if (item.section) return `<div class="nav-section">${item.section}</div>`;
    const badge = item.badge ? `<span class="badge">${item.badge}</span>` : '';
    return `<div class="nav-item" data-page="${item.id}" onclick="navigateTo('${item.id}')">`+
      `<span class="nav-icon">${item.icon}</span>${item.label}${badge}</div>`;
  }).join('');
}

function navigateTo(page) {
  currentPage = page;
  document.querySelectorAll('.nav-item').forEach(el => el.classList.toggle('active', el.dataset.page===page));
  const titles = {dashboard:'Dashboard',opportunities:'Opportunities',submit_opportunity:'Submit New Opportunity',approvals:'Approvals & Pending',targets:'Targets & Goals',team:'Team Overview',users:'User Management',settings:'Settings'};
  document.getElementById('topbarTitle').textContent = titles[page] || page;
  document.getElementById('topbarActions').innerHTML = '';
  renderPage(page);
}
let currentPage = 'dashboard';

// ============================================================
// PAGES ROUTER
// ============================================================
function renderPage(page) {
  const cont = document.getElementById('mainContent');
  switch(page) {
    case 'dashboard': cont.innerHTML = renderDashboard(); break;
    case 'opportunities': cont.innerHTML = renderOpportunities(); break;
    case 'submit_opportunity': cont.innerHTML = renderSubmitOpportunity(); break;
    case 'approvals': cont.innerHTML = renderApprovals(); break;
    case 'targets': cont.innerHTML = renderTargets(); break;
    case 'team': cont.innerHTML = renderTeam(); break;
    case 'users': cont.innerHTML = renderUsers(); break;
    case 'settings': cont.innerHTML = renderSettings(); break;
    default: cont.innerHTML = '<div class="empty-state"><div class="empty-icon">🔍</div><h4>Page not found</h4></div>';
  }
  attachPageEvents(page);
}

// ============================================================
// VISIBILITY RULES
// ============================================================
function getVisibleOpportunities() {
  const all = DB.get('opportunities', []);
  if (currentUser.role === 'admin') return all;
  if (currentUser.role === 'manager') {
    const subordinates = getSubordinates(currentUser.id).map(u=>u.id);
    subordinates.push(currentUser.id);
    return all.filter(o => subordinates.includes(o.createdBy) || o.createdBy === currentUser.id);
  }
  return all.filter(o => o.createdBy === currentUser.id);
}

function getSubordinates(managerId) {
  const users = DB.get('users', []);
  return users.filter(u => u.managerId === managerId && u.status === 'active');
}

function canApprove(approval) {
  if (currentUser.role === 'admin') return true;
  if (currentUser.role === 'manager' && approval.approverId === currentUser.id) return true;
  return false;
}

function getVisibleUsers() {
  const users = DB.get('users', []).filter(u=>u.status==='active');
  if (currentUser.role === 'admin') return users;
  if (currentUser.role === 'manager') return [currentUser, ...getSubordinates(currentUser.id)];
  return [currentUser];
}

function stringToColor(str='') {
  const palette = ['#3b82f6','#10b981','#f59e0b','#8b5cf6','#ef4444','#f97316','#06b6d4','#ec4899','#84cc16','#6366f1'];
  const seed = (str||'').split('').reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
  return palette[seed % palette.length];
}

function getOpportunityOwnerName(opp) {
  if (opp?.source && opp.source.trim()) return opp.source.trim();
  const owner = DB.get('users', []).find(u => u.id === opp?.createdBy);
  return owner?.name || 'Unassigned';
}

function getOpportunityOwnerMeta(opp) {
  const name = getOpportunityOwnerName(opp);
  const users = DB.get('users', []);
  const owner = users.find(u => u.id === opp?.createdBy) || users.find(u => u.name.toLowerCase() === name.toLowerCase());
  const avatar = owner?.avatar || name.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2) || 'NA';
  const color = owner?.color || stringToColor(name);
  const role = owner?.role || '';
  return { name, avatar, color, role };
}

function getUniqueValues(list, picker) {
  return [...new Set(list.map(picker).filter(Boolean))].sort((a,b)=>String(a).localeCompare(String(b)));
}

function getFilteredOpportunities(opps, filters={}) {
  const q = (filters.q || '').trim().toLowerCase();
  return opps.filter(o => {
    const ownerName = getOpportunityOwnerName(o);
    if (q) {
      const haystack = [
        o.opp_no, o.msme, o.description, o.technology, o.contact_name, o.district,
        o.location, ownerName, o.proposal_status, o.po_status, o.payment_status
      ].join(' ').toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    if (filters.owner && ownerName !== filters.owner) return false;
    if (filters.district && o.district !== filters.district) return false;
    if (filters.po && o.po_status !== filters.po) return false;
    if (filters.proposal && o.proposal_status !== filters.proposal) return false;
    if (filters.tech && o.technology !== filters.tech) return false;
    if (filters.msme && o.msme !== filters.msme) return false;
    if (filters.completion && o.completion_status !== filters.completion) return false;
    if (filters.payment && (o.payment_status || '') !== filters.payment) return false;
    return true;
  });
}

function buildOwnerPerformance(opps) {
  const owners = {};
  opps.forEach(o => {
    const owner = getOpportunityOwnerMeta(o);
    if (!owners[owner.name]) {
      owners[owner.name] = {
        ...owner,
        opps:0,
        pipeline:0,
        proposalSentValue:0,
        proposalSentCount:0,
        poReceivedValue:0,
        poReceivedCount:0,
        poPendingCount:0,
        wipCount:0
      };
    }
    const row = owners[owner.name];
    row.opps += 1;
    row.pipeline += o.proposal_amount || 0;
    if (o.proposal_status === 'Proposal Sent') {
      row.proposalSentCount += 1;
      row.proposalSentValue += o.proposal_amount || 0;
    }
    if (o.po_status === 'PO Received') {
      row.poReceivedCount += 1;
      row.poReceivedValue += o.proposal_amount || 0;
    }
    if (o.po_status === 'PO to be received') row.poPendingCount += 1;
    if (o.completion_status === 'WIP') row.wipCount += 1;
  });
  return Object.values(owners).sort((a,b)=>b.pipeline-a.pipeline || b.opps-a.opps);
}

function readFilters(ids) {
  const out = {};
  Object.entries(ids).forEach(([key, id]) => out[key] = document.getElementById(id)?.value || '');
  return out;
}

const GS_CONFIG_DEFAULTS = {
  url: '',
  spreadsheetId: '',
  gid: '',
  csvUrl: '',
  tsvUrl: '',
  dirty: false,
  lastLinkedAt: '',
  lastImportedAt: '',
  lastExportedAt: '',
  lastCopiedAt: ''
};

const SHEET_COLUMNS = [
  { key:'opp_no', label:'Opp #', aliases:['Opp No', 'Opportunity No', '#'] },
  { key:'source', label:'Source', aliases:['Owner', 'Assigned To'] },
  { key:'msme', label:'MSME Name', aliases:['MSME', 'Company', 'MSME / Company'] },
  { key:'district', label:'District', aliases:[] },
  { key:'location', label:'Location', aliases:[] },
  { key:'description', label:'Description', aliases:['Opportunity', 'Problem Statement'] },
  { key:'technology', label:'Technology', aliases:['Tech'] },
  { key:'contact_name', label:'Contact Name', aliases:['Contact', 'Contact Person'] },
  { key:'email', label:'Email', aliases:[] },
  { key:'phone', label:'Phone', aliases:['Mobile'] },
  { key:'site_alignment', label:'Site Alignment', aliases:['Site Visit'] },
  { key:'estimation_type', label:'Estimation Type', aliases:['Estimate Type'] },
  { key:'proposal_amount', label:'Proposal Amount', aliases:['Amount', 'Amount (Rs)', 'Proposal Value'] },
  { key:'proposal_status', label:'Proposal Status', aliases:[] },
  { key:'final_alignment', label:'Final Alignment', aliases:['Alignment'] },
  { key:'po_status', label:'PO Status', aliases:['PO'] },
  { key:'completion_date', label:'Completion Date', aliases:[] },
  { key:'completion_status', label:'Completion Status', aliases:['Execution Status'] },
  { key:'payment_status', label:'Payment Status', aliases:['Payment'] },
  { key:'supplier_name', label:'Supplier Name', aliases:['Vendor Name'] },
  { key:'createdAt', label:'Added At', aliases:['Created At'] },
  { key:'updatedAt', label:'Updated At', aliases:['Last Updated', 'Modified At'] }
];

const SHEET_HEADER_LOOKUP = SHEET_COLUMNS.reduce((lookup, column) => {
  [column.label, column.key, ...(column.aliases || [])].forEach(alias => {
    lookup[normalizeSheetHeader(alias)] = column.key;
  });
  return lookup;
}, {});

function normalizeSheetHeader(value='') {
  return String(value || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '');
}

function escapeHtml(value='') {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeString(value='') {
  return String(value ?? '').trim();
}

function formatGsDate(value) {
  return value ? fmtDateTime(value) : 'Not yet';
}

function formatGsId(value='') {
  if (!value) return 'Waiting for link';
  return value.length > 20 ? `${value.slice(0, 10)}...${value.slice(-6)}` : value;
}

function parseGoogleSheetLink(rawUrl='') {
  const text = safeString(rawUrl);
  if (!text) return null;
  try {
    const parsed = new URL(text);
    const isDocsHost = parsed.hostname === 'docs.google.com' || parsed.hostname.endsWith('.docs.google.com');
    const match = parsed.pathname.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
    if (!isDocsHost || !match) return null;
    const spreadsheetId = match[1];
    const gidMatch = parsed.hash.match(/gid=([0-9]+)/);
    const gid = parsed.searchParams.get('gid') || (gidMatch ? gidMatch[1] : '');
    const canonicalUrl = `https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit${gid ? `#gid=${gid}` : ''}`;
    const csvUrl = `https://docs.google.com/spreadsheets/d/${spreadsheetId}/export?format=csv${gid ? `&gid=${gid}` : ''}`;
    const tsvUrl = `https://docs.google.com/spreadsheets/d/${spreadsheetId}/export?format=tsv${gid ? `&gid=${gid}` : ''}`;
    return { spreadsheetId, gid, canonicalUrl, csvUrl, tsvUrl };
  } catch (error) {
    return null;
  }
}

function getGsConfig() {
  const saved = DB.get('gsConfig', {});
  const parsed = parseGoogleSheetLink(saved?.url || '');
  return {
    ...GS_CONFIG_DEFAULTS,
    ...saved,
    ...(parsed ? {
      url: parsed.canonicalUrl,
      spreadsheetId: parsed.spreadsheetId,
      gid: parsed.gid,
      csvUrl: parsed.csvUrl,
      tsvUrl: parsed.tsvUrl
    } : {})
  };
}

function getGsStatusText(gs=getGsConfig()) {
  if (!gs.url) return 'Not configured';
  if (gs.dirty) return 'Linked and waiting for export';
  if (gs.lastImportedAt || gs.lastExportedAt || gs.lastCopiedAt) return 'Linked and recently synced';
  return 'Linked and ready';
}

function getGsAlertTone(gs=getGsConfig()) {
  if (!gs.url) return 'alert-info';
  return gs.dirty ? 'alert-warning' : 'alert-success';
}

function renderGsMetaCards(gs=getGsConfig()) {
  return `
    <div class="gs-meta-grid">
      <div class="gs-meta-card">
        <div class="gs-meta-kicker">Spreadsheet ID</div>
        <div class="gs-meta-value mono" title="${escapeHtml(gs.spreadsheetId || '')}">${escapeHtml(formatGsId(gs.spreadsheetId))}</div>
      </div>
      <div class="gs-meta-card">
        <div class="gs-meta-kicker">Selected Tab</div>
        <div class="gs-meta-value">${gs.gid ? `gid=${escapeHtml(gs.gid)}` : 'Default sheet tab'}</div>
      </div>
      <div class="gs-meta-card">
        <div class="gs-meta-kicker">Last Import</div>
        <div class="gs-meta-value">${escapeHtml(formatGsDate(gs.lastImportedAt))}</div>
      </div>
      <div class="gs-meta-card">
        <div class="gs-meta-kicker">Last Export / Copy</div>
        <div class="gs-meta-value">${escapeHtml(formatGsDate(gs.lastCopiedAt || gs.lastExportedAt))}</div>
      </div>
    </div>
  `;
}

function renderGsColumnsPreview() {
  return `
    <div class="gs-columns">
      ${SHEET_COLUMNS.slice(0, 10).map(column => `<span class="gs-column-pill">${escapeHtml(column.label)}</span>`).join('')}
      <span class="gs-column-pill">+${SHEET_COLUMNS.length - 10} more columns</span>
    </div>
  `;
}

function getSheetExportValue(opp, key) {
  const value = opp?.[key];
  if (key === 'proposal_amount') return Number.isFinite(Number(value)) ? Number(value) : 0;
  if (key === 'opp_no') {
    const parsed = parseIntegerValue(value);
    return parsed === null ? '' : parsed;
  }
  return value ?? '';
}

function normalizeDelimitedValue(value='', delimiter=',') {
  const text = String(value ?? '');
  if (delimiter === '\t') return text.replace(/\r?\n/g, ' ').replace(/\t/g, ' ').trim();
  if (/[",\r\n]/.test(text)) return `"${text.replace(/"/g, '""')}"`;
  return text;
}

function buildSheetDelimitedText(delimiter=',') {
  const opps = DB.get('opportunities', []);
  const headers = SHEET_COLUMNS.map(column => column.label);
  const rows = opps.map(opp => SHEET_COLUMNS.map(column => normalizeDelimitedValue(getSheetExportValue(opp, column.key), delimiter)).join(delimiter));
  return [headers.join(delimiter), ...rows].join('\n');
}

function downloadTextFile(text, filename, type) {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function recordGsActivity(type) {
  const existing = DB.get('gsConfig', null);
  if (!existing) return;
  const now = new Date().toISOString();
  const next = { ...existing };
  if (type === 'linked') next.lastLinkedAt = now;
  if (type === 'import') {
    next.lastImportedAt = now;
    next.dirty = false;
  }
  if (type === 'export') {
    next.lastExportedAt = now;
    next.dirty = false;
  }
  if (type === 'copy') {
    next.lastCopiedAt = now;
    next.dirty = false;
  }
  DB.set('gsConfig', next);
}

function markSheetDirty() {
  const existing = DB.get('gsConfig', null);
  if (!existing?.url) return;
  DB.set('gsConfig', { ...existing, dirty: true });
}

function downloadSheetCsv() {
  const gs = getGsConfig();
  const csv = buildSheetDelimitedText(',');
  downloadTextFile(csv, `mbi_oppertunities_hub_sheet_ready_${Date.now()}.csv`, 'text/csv;charset=utf-8;');
  if (gs.url) {
    recordGsActivity('export');
    if (currentPage === 'settings') navigateTo('settings');
  }
  showToast(gs.url ? 'Sheet-ready CSV downloaded.' : 'Sheet-ready CSV downloaded. Add a Google Sheets link when you are ready.', 'success');
}

function fallbackCopyText(text) {
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', 'readonly');
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  document.execCommand('copy');
  document.body.removeChild(area);
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  fallbackCopyText(text);
}

async function copySheetTsv() {
  const gs = getGsConfig();
  if (!gs.url) {
    showToast('Add a Google Sheets share link in Settings first.', 'error');
    return;
  }
  try {
    await copyTextToClipboard(buildSheetDelimitedText('\t'));
    recordGsActivity('copy');
    showToast('Paste-ready Google Sheets data copied to your clipboard.', 'success');
    if (currentPage === 'settings') navigateTo('settings');
  } catch (error) {
    showToast('Clipboard copy failed on this browser.', 'error');
  }
}

function parseNumberValue(value, fallback=0) {
  const cleaned = String(value ?? '').replace(/[^0-9.-]/g, '');
  if (!cleaned) return fallback;
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function parseIntegerValue(value, fallback=null) {
  const cleaned = String(value ?? '').replace(/[^0-9-]/g, '');
  if (!cleaned) return fallback;
  const parsed = parseInt(cleaned, 10);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function parseCsvText(text='') {
  const rows = [];
  let row = [];
  let cell = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (inQuotes) {
      if (char === '"' && text[i + 1] === '"') {
        cell += '"';
        i += 1;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        cell += char;
      }
      continue;
    }
    if (char === '"') {
      inQuotes = true;
      continue;
    }
    if (char === ',') {
      row.push(cell);
      cell = '';
      continue;
    }
    if (char === '\n') {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
      continue;
    }
    if (char !== '\r') cell += char;
  }
  row.push(cell);
  rows.push(row);
  return rows.filter(cells => cells.some(value => safeString(value)));
}

function buildSheetImportRecords(csvText) {
  const rows = parseCsvText(csvText);
  if (!rows.length) throw new Error('The linked sheet is empty.');
  const headers = rows[0].map(value => safeString(value));
  const fieldMap = headers.map(header => SHEET_HEADER_LOOKUP[normalizeSheetHeader(header)] || '');
  if (!fieldMap.includes('msme')) throw new Error('The linked sheet is missing an MSME Name column.');
  return rows.slice(1).map(row => {
    const raw = {};
    fieldMap.forEach((field, index) => {
      if (field) raw[field] = safeString(row[index] ?? '');
    });
    if (!raw.msme && !raw.description && !raw.opp_no) return null;
    return {
      opp_no: parseIntegerValue(raw.opp_no, null),
      source: raw.source || '',
      msme: raw.msme || '',
      district: raw.district || '',
      location: raw.location || '',
      description: raw.description || '',
      technology: raw.technology || '',
      contact_name: raw.contact_name || '',
      email: raw.email || '',
      phone: raw.phone || '',
      site_alignment: raw.site_alignment || '',
      estimation_type: raw.estimation_type || '',
      proposal_amount: parseNumberValue(raw.proposal_amount, 0),
      proposal_status: raw.proposal_status || '',
      final_alignment: raw.final_alignment || '',
      po_status: raw.po_status || '',
      completion_date: raw.completion_date || '',
      completion_status: raw.completion_status || '',
      payment_status: raw.payment_status || '',
      supplier_name: raw.supplier_name || '',
      createdAt: raw.createdAt || '',
      updatedAt: raw.updatedAt || ''
    };
  }).filter(Boolean);
}

function buildOpportunityLookupKey(record={}) {
  const keyParts = [record.msme, record.description, record.district].map(part => safeString(part).toLowerCase());
  if (!keyParts.some(Boolean)) return '';
  return keyParts.join('|');
}

function normalizeSheetComparableValue(key, value) {
  if (key === 'proposal_amount') return parseNumberValue(value, 0);
  if (key === 'opp_no') return parseIntegerValue(value, '');
  return safeString(value).toLowerCase();
}

function hasSheetRecordChanges(existingOpp, importedOpp) {
  return SHEET_COLUMNS.some(column => normalizeSheetComparableValue(column.key, existingOpp?.[column.key]) !== normalizeSheetComparableValue(column.key, importedOpp?.[column.key]));
}

function getNextOpportunityNumber(opps=[]) {
  return opps.reduce((max, opp) => Math.max(max, parseIntegerValue(opp?.opp_no, 0) || 0), 0) + 1;
}

function mergeImportedOpportunities(existingOpps, importedRecords) {
  const merged = [...existingOpps];
  const byOppNo = new Map();
  const byKey = new Map();
  let nextOppNo = getNextOpportunityNumber(existingOpps);

  merged.forEach((opp, index) => {
    const oppNo = parseIntegerValue(opp?.opp_no, null);
    const lookupKey = buildOpportunityLookupKey(opp);
    if (oppNo !== null) byOppNo.set(String(oppNo), index);
    if (lookupKey) byKey.set(lookupKey, index);
  });

  let created = 0;
  let updated = 0;
  let unchanged = 0;

  importedRecords.forEach((record, index) => {
    const oppNo = parseIntegerValue(record.opp_no, null);
    const lookupKey = buildOpportunityLookupKey(record);
    const matchedIndex = oppNo !== null && byOppNo.has(String(oppNo))
      ? byOppNo.get(String(oppNo))
      : (lookupKey && byKey.has(lookupKey) ? byKey.get(lookupKey) : -1);
    const now = new Date().toISOString();

    if (matchedIndex >= 0) {
      const existing = merged[matchedIndex];
      if (!hasSheetRecordChanges(existing, record)) {
        unchanged += 1;
        return;
      }
      const history = Array.isArray(existing.history) ? [...existing.history] : [];
      history.push({ action:'Refreshed from Google Sheets', by: currentUser?.id || 'sheet_import', at: now });
      merged[matchedIndex] = {
        ...existing,
        ...record,
        id: existing.id,
        createdAt: existing.createdAt || record.createdAt || now,
        createdBy: existing.createdBy || currentUser?.id || 'sheet_import',
        updatedAt: now,
        notes: Array.isArray(existing.notes) ? existing.notes : [],
        history
      };
      updated += 1;
      return;
    }

    const createdOpp = {
      ...record,
      id: `opp_${Date.now()}_${index}`,
      opp_no: oppNo === null ? nextOppNo++ : oppNo,
      createdAt: record.createdAt || now,
      createdBy: currentUser?.id || 'sheet_import',
      updatedAt: record.updatedAt || now,
      notes: [],
      history: [{ action:'Imported from Google Sheets', by: currentUser?.id || 'sheet_import', at: now }]
    };
    merged.push(createdOpp);
    const newIndex = merged.length - 1;
    const newKey = buildOpportunityLookupKey(createdOpp);
    byOppNo.set(String(createdOpp.opp_no), newIndex);
    if (newKey) byKey.set(newKey, newIndex);
    created += 1;
  });

  return { items: merged, created, updated, unchanged };
}

async function importFromGoogleSheet() {
  const gs = getGsConfig();
  if (!gs.url) {
    showToast('Add a Google Sheets share link in Settings first.', 'error');
    return;
  }
  try {
    const response = await fetch(`${gs.csvUrl}${gs.csvUrl.includes('?') ? '&' : '?'}cacheBust=${Date.now()}`, { cache:'no-store' });
    if (!response.ok) throw new Error(`Google returned ${response.status}`);
    const csvText = await response.text();
    const imported = buildSheetImportRecords(csvText);
    const result = mergeImportedOpportunities(DB.get('opportunities', []), imported);
    DB.set('opportunities', result.items);
    recordGsActivity('import');
    closeModal();
    if (currentPage) navigateTo(currentPage);
    showToast(`Imported ${result.created} new, updated ${result.updated}, unchanged ${result.unchanged}.`, 'success');
  } catch (error) {
    showToast('Could not read the linked sheet. Make sure the sheet is shared for link access.', 'error');
  }
}

function openSheetWorkspace() {
  const gs = getGsConfig();
  if (!gs.url) {
    navigateTo('settings');
    showToast('Add a Google Sheets share link in Settings first.', 'info');
    return;
  }
  const alertTone = getGsAlertTone(gs);
  const message = gs.dirty
    ? 'Local CRM changes are ready. Export a CSV or copy the grid into the linked Google Sheet.'
    : 'The Google Sheets link is active. You can import the latest rows or open the linked sheet directly.';
  openModal('Google Sheets Workspace', `
    <div class="alert ${alertTone}"><div>${escapeHtml(message)}</div></div>
    ${renderGsMetaCards(gs)}
    <div class="text-sm text-muted">Template columns used by this product</div>
    ${renderGsColumnsPreview()}
    <div class="gs-actions">
      <button class="btn btn-primary" onclick="downloadSheetCsv()">Download Sheet-ready CSV</button>
      <button class="btn btn-secondary" onclick="copySheetTsv()">Copy Paste-ready Data</button>
      <button class="btn btn-secondary" onclick="importFromGoogleSheet()">Import from Linked Sheet</button>
      <a href="${escapeHtml(gs.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">Open Sheet</a>
    </div>
  `, [{ label:'Close', class:'btn-secondary', onclick:'closeModal()' }], 'modal-lg');
}

// ============================================================
// DASHBOARD PAGE
// ============================================================
function renderDashboard() {
  const opps = getVisibleOpportunities();
  const totalVal = opps.reduce((s,o)=>s+(o.proposal_amount||0),0);
  const poReceived = opps.filter(o=>o.po_status==='PO Received').length;
  const pending = opps.filter(o=>o.po_status==='PO to be received').length;
  const wip = opps.filter(o=>o.completion_status==='WIP').length;
  const rejected = opps.filter(o=>o.po_status==='Proposal Rejected').length;
  const pendApprovals = DB.get('approvals',[]).filter(a=>a.status==='pending' && canApprove(a)).length;

  // By tech
  const techMap = {};
  opps.forEach(o=>{ if(o.technology){ techMap[o.technology]=(techMap[o.technology]||0)+1; } });
  const topTech = Object.entries(techMap).sort((a,b)=>b[1]-a[1]).slice(0,5);

  // By MSME
  const msmeMap = {};
  opps.forEach(o=>{ msmeMap[o.msme]=(msmeMap[o.msme]||0)+1; });
  const topMsme = Object.entries(msmeMap).sort((a,b)=>b[1]-a[1]).slice(0,5);

  // By district
  const distMap = {};
  opps.forEach(o=>{ if(o.district){ distMap[o.district]=(distMap[o.district]||0)+1; } });

  // Pipeline by status
  const statusMap = {};
  opps.forEach(o=>{ const s=o.po_status||'Unknown'; statusMap[s]=(statusMap[s]||0)+1; });

  // My targets
  const targets = DB.get('targets',[]).filter(t=>t.assignedTo===currentUser.id);
  const activeTarget = targets.find(t=>t.status==='active');

  const userTeam = (currentUser.role==='admin') ? DB.get('users',[]).filter(u=>u.status==='active') : getVisibleUsers();

  return `
  <div class="stats-grid">
    <div class="stat-card stat-blue">
      <div class="stat-icon">◈</div>
      <div class="stat-value">${opps.length}</div>
      <div class="stat-label">Total Opportunities</div>
      <div class="stat-sub">Across ${Object.keys(msmeMap).length} MSMEs</div>
    </div>
    <div class="stat-card stat-gold">
      <div class="stat-icon">₹</div>
      <div class="stat-value">${formatCrore(totalVal)}</div>
      <div class="stat-label">Total Pipeline Value</div>
      <div class="stat-sub">Sum of all proposals</div>
    </div>
    <div class="stat-card stat-green">
      <div class="stat-icon">✔</div>
      <div class="stat-value">${poReceived}</div>
      <div class="stat-label">PO Received</div>
      <div class="stat-sub">Confirmed orders</div>
    </div>
    <div class="stat-card stat-purple">
      <div class="stat-icon">⏳</div>
      <div class="stat-value">${pending}</div>
      <div class="stat-label">PO Pending</div>
      <div class="stat-sub">Awaiting purchase order</div>
    </div>
    <div class="stat-card stat-orange">
      <div class="stat-icon">⚙</div>
      <div class="stat-value">${wip}</div>
      <div class="stat-label">Work in Progress</div>
      <div class="stat-sub">Active projects</div>
    </div>
    ${pendApprovals>0?`<div class="stat-card stat-red"><div class="stat-icon">🔔</div><div class="stat-value">${pendApprovals}</div><div class="stat-label">Pending Approvals</div><div class="stat-sub">Requires your review</div></div>`:''}
  </div>

  ${activeTarget ? `
  <div class="card mb-24" style="border-color:var(--gold);background:linear-gradient(135deg,rgba(245,158,11,0.05),transparent);">
    <div class="flex-between mb-16">
      <h3 style="color:var(--gold2);">🎯 My Active Target — ${activeTarget.period}</h3>
      <span class="pill pill-gold">Active</span>
    </div>
    <div class="grid-4">
      <div><div class="text-xs text-muted" style="text-transform:uppercase;letter-spacing:.8px;margin-bottom:4px;">Opportunities Target</div><div style="font-size:24px;font-weight:800;font-family:'Syne',sans-serif;">${activeTarget.oppTarget||'-'}</div></div>
      <div><div class="text-xs text-muted" style="text-transform:uppercase;letter-spacing:.8px;margin-bottom:4px;">Achieved</div><div style="font-size:24px;font-weight:800;font-family:'Syne',sans-serif;color:var(--green2);">${opps.length}</div></div>
      <div><div class="text-xs text-muted" style="text-transform:uppercase;letter-spacing:.8px;margin-bottom:4px;">Value Target</div><div style="font-size:24px;font-weight:800;font-family:'Syne',sans-serif;">₹${(activeTarget.valueTarget||0).toLocaleString('en-IN')}</div></div>
      <div><div class="text-xs text-muted" style="text-transform:uppercase;letter-spacing:.8px;margin-bottom:4px;">PO Target</div><div style="font-size:24px;font-weight:800;font-family:'Syne',sans-serif;">${activeTarget.poTarget||'-'}</div></div>
    </div>
    <div class="mt-16">
      <div class="flex-between mb-8"><span class="text-sm text-muted">Opportunity Achievement</span><span class="text-sm mono">${opps.length} / ${activeTarget.oppTarget||0}</span></div>
      <div class="progress-wrap"><div class="progress-bar progress-gold" style="width:${Math.min(100,Math.round((opps.length/(activeTarget.oppTarget||1))*100))}%"></div></div>
    </div>
  </div>
  ` : ''}

  <div class="grid-2 mb-24">
    <div class="card">
      <div class="section-header"><h3>Pipeline by Status</h3></div>
      ${Object.entries(statusMap).map(([s,c])=>`
      <div class="chart-bar-row">
        <div class="chart-bar-label">${s}</div>
        <div class="chart-bar-track"><div class="chart-bar-fill" style="width:${Math.round((c/opps.length)*100)}%;background:${statusColor(s)};"></div></div>
        <div class="chart-bar-val">${c}</div>
      </div>`).join('')}
    </div>
    <div class="card">
      <div class="section-header"><h3>Top Technologies</h3></div>
      ${topTech.map(([t,c])=>`
      <div class="chart-bar-row">
        <div class="chart-bar-label">${t}</div>
        <div class="chart-bar-track"><div class="chart-bar-fill" style="width:${Math.round((c/opps.length)*100)}%;background:var(--accent);"></div></div>
        <div class="chart-bar-val">${c}</div>
      </div>`).join('')}
    </div>
  </div>

  <div class="grid-2 mb-24">
    <div class="card">
      <div class="section-header"><h3>Top MSMEs by Volume</h3></div>
      ${topMsme.map(([m,c])=>`
      <div class="chart-bar-row">
        <div class="chart-bar-label">${m}</div>
        <div class="chart-bar-track"><div class="chart-bar-fill" style="width:${Math.round((c/opps.length)*100)}%;background:var(--purple);"></div></div>
        <div class="chart-bar-val">${c}</div>
      </div>`).join('')}
    </div>
    <div class="card">
      <div class="section-header"><h3>By District</h3></div>
      ${Object.entries(distMap).map(([d,c])=>`
      <div class="chart-bar-row">
        <div class="chart-bar-label">${d}</div>
        <div class="chart-bar-track"><div class="chart-bar-fill" style="width:${Math.round((c/opps.length)*100)}%;background:var(--green);"></div></div>
        <div class="chart-bar-val">${c}</div>
      </div>`).join('')}
    </div>
  </div>

  ${(currentUser.role==='admin'||currentUser.role==='manager') ? `
  <div class="card">
    <div class="section-header"><h3>Team Performance</h3></div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Name</th><th>Role</th><th>Dept</th><th>Opps</th><th>Pipeline Value</th><th>PO Received</th><th>WIP</th></tr></thead>
        <tbody>
          ${userTeam.map(u=>{
            const uo = DB.get('opportunities',[]).filter(o=>o.createdBy===u.id);
            const uVal = uo.reduce((s,o)=>s+(o.proposal_amount||0),0);
            const uPO = uo.filter(o=>o.po_status==='PO Received').length;
            const uWIP = uo.filter(o=>o.completion_status==='WIP').length;
            return `<tr>
              <td><div class="flex items-center gap-8"><div class="user-avatar" style="width:28px;height:28px;font-size:11px;background:${u.color||'var(--accent3)'};">${u.avatar}</div>${u.name}</div></td>
              <td><span class="pill pill-${u.role==='admin'?'gold':u.role==='manager'?'blue':'green'}">${u.role}</span></td>
              <td>${u.dept}</td>
              <td class="fw-600">${uo.length}</td>
              <td class="mono text-sm">₹${uVal.toLocaleString('en-IN')}</td>
              <td><span class="pill pill-green">${uPO}</span></td>
              <td><span class="pill pill-blue">${uWIP}</span></td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>
    </div>
  </div>` : ''}
  `;
}

// ============================================================
// OPPORTUNITIES PAGE
// ============================================================
function renderOpportunities(filter={}) {
  const topAct = document.getElementById('topbarActions');
  if (topAct) {
    topAct.innerHTML = `
      <button class="sync-btn" onclick="syncToSheets()" id="syncBtn">📊 Sync to Google Sheets</button>
      ${currentUser.role!=='executive'?`<button class="btn btn-primary btn-sm" onclick="openAddOpportunity()">+ Add Opportunity</button>`:''}
    `;
  }

  const opps = getVisibleOpportunities();
  const districts = [...new Set(opps.map(o=>o.district).filter(Boolean))];
  const msmes = [...new Set(opps.map(o=>o.msme).filter(Boolean))];
  const techs = [...new Set(opps.map(o=>o.technology).filter(Boolean))];

  return `
  <div class="filter-bar">
    <div class="search-wrap">
      <span class="search-icon">🔍</span>
      <input class="search-input" id="oppSearch" placeholder="Search MSME, description, tech…" oninput="filterOpportunities()" />
    </div>
    <select class="filter-select" id="filterDistrict" onchange="filterOpportunities()">
      <option value="">All Districts</option>
      ${districts.map(d=>`<option value="${d}">${d}</option>`).join('')}
    </select>
    <select class="filter-select" id="filterPO" onchange="filterOpportunities()">
      <option value="">All PO Status</option>
      <option>PO not received</option>
      <option>PO to be received</option>
      <option>PO Received</option>
      <option>Proposal Rejected</option>
    </select>
    <select class="filter-select" id="filterTech" onchange="filterOpportunities()">
      <option value="">All Technologies</option>
      ${techs.map(t=>`<option value="${t}">${t}</option>`).join('')}
    </select>
    <select class="filter-select" id="filterMsme" onchange="filterOpportunities()">
      <option value="">All MSMEs</option>
      ${msmes.map(m=>`<option value="${m}">${m}</option>`).join('')}
    </select>
    <button class="btn btn-secondary btn-sm" onclick="clearOppFilters()">Clear</button>
  </div>
  <div id="oppTableWrap">${renderOppTable(opps)}</div>
  `;
}

function renderOppTable(opps) {
  if (!opps.length) return `<div class="empty-state"><div class="empty-icon">◈</div><h4>No opportunities found</h4><p>Try adjusting your filters</p></div>`;
  const users = DB.get('users',[]);
  return `
  <div class="table-wrap">
    <table>
      <thead><tr>
        <th>#</th>
        <th>MSME</th>
        <th>Description</th>
        <th>Technology</th>
        <th>District</th>
        <th>Amount (₹)</th>
        <th>Proposal</th>
        <th>PO Status</th>
        <th>Owner</th>
        <th>Actions</th>
      </tr></thead>
      <tbody>
        ${opps.map(o=>{
          const owner = users.find(u=>u.id===o.createdBy);
          return `<tr>
            <td class="mono text-sm">${o.opp_no||'-'}</td>
            <td class="fw-600">${o.msme}</td>
            <td class="td-truncate" title="${o.description}">${o.description}</td>
            <td>${o.technology?`<span class="pill pill-purple text-xs">${o.technology}</span>`:'-'}</td>
            <td>${o.district||'-'}</td>
            <td class="mono text-sm">${o.proposal_amount?'₹'+o.proposal_amount.toLocaleString('en-IN'):'-'}</td>
            <td>${proposalPill(o.proposal_status)}</td>
            <td>${poPill(o.po_status)}</td>
            <td>${owner?`<div class="flex items-center gap-4"><div class="user-avatar" style="width:22px;height:22px;font-size:9px;background:${owner.color||'var(--accent3)'};">${owner.avatar}</div><span class="text-sm">${owner.name.split(' ')[0]}</span></div>`:'-'}</td>
            <td>
              <div class="flex-gap">
                <button class="btn btn-secondary btn-xs" onclick="viewOpportunity('${o.id}')">View</button>
                ${canEditOpp(o)?`<button class="btn btn-xs" style="background:rgba(245,158,11,0.15);color:var(--gold2);border:1px solid rgba(245,158,11,0.3);" onclick="editOpportunity('${o.id}')">Edit</button>`:''}
              </div>
            </td>
          </tr>`;
        }).join('')}
      </tbody>
    </table>
  </div>
  <div class="flex-between mt-16">
    <span class="text-sm text-muted">Showing ${opps.length} opportunities</span>
    <span class="text-sm text-muted">Total Pipeline: <strong class="text-accent">₹${opps.reduce((s,o)=>s+(o.proposal_amount||0),0).toLocaleString('en-IN')}</strong></span>
  </div>`;
}

function canEditOpp(opp) {
  if (currentUser.role==='admin') return true;
  if (currentUser.role==='manager') return true;
  return opp.createdBy === currentUser.id;
}

function filterOpportunities() {
  const q = (document.getElementById('oppSearch')?.value||'').toLowerCase();
  const dist = document.getElementById('filterDistrict')?.value||'';
  const po = document.getElementById('filterPO')?.value||'';
  const tech = document.getElementById('filterTech')?.value||'';
  const msme = document.getElementById('filterMsme')?.value||'';
  let opps = getVisibleOpportunities();
  if (q) opps = opps.filter(o => (o.msme+o.description+o.technology+o.contact_name).toLowerCase().includes(q));
  if (dist) opps = opps.filter(o=>o.district===dist);
  if (po) opps = opps.filter(o=>o.po_status===po);
  if (tech) opps = opps.filter(o=>o.technology===tech);
  if (msme) opps = opps.filter(o=>o.msme===msme);
  document.getElementById('oppTableWrap').innerHTML = renderOppTable(opps);
}

function clearOppFilters() {
  ['oppSearch','filterDistrict','filterPO','filterTech','filterMsme'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});
  filterOpportunities();
}

function viewOpportunity(id) {
  const opps = DB.get('opportunities',[]);
  const o = opps.find(x=>x.id===id); if(!o) return;
  const users = DB.get('users',[]);
  const owner = users.find(u=>u.id===o.createdBy);
  openModal('Opportunity Details', `
    <div class="detail-section">
      <div class="flex-between mb-16">
        <div>
          <h2 style="font-size:20px;margin-bottom:6px;">${o.msme}</h2>
          <p class="text-muted">${o.description}</p>
        </div>
        <div class="flex-col items-center gap-8">
          ${proposalPill(o.proposal_status)}
          ${poPill(o.po_status)}
        </div>
      </div>
    </div>
    <div class="detail-section">
      <h4>Basic Information</h4>
      <div class="detail-grid">
        <div class="detail-item"><div class="di-label">Opportunity #</div><div class="di-value mono">${o.opp_no||'-'}</div></div>
        <div class="detail-item"><div class="di-label">Source</div><div class="di-value">${o.source||'-'}</div></div>
        <div class="detail-item"><div class="di-label">District</div><div class="di-value">${o.district||'-'}</div></div>
        <div class="detail-item"><div class="di-label">Location</div><div class="di-value">${o.location||'-'}</div></div>
        <div class="detail-item"><div class="di-label">Technology</div><div class="di-value">${o.technology||'-'}</div></div>
        <div class="detail-item"><div class="di-label">Site Alignment</div><div class="di-value">${o.site_alignment||'-'}</div></div>
      </div>
    </div>
    <div class="detail-section">
      <h4>Contact Information</h4>
      <div class="detail-grid">
        <div class="detail-item"><div class="di-label">Contact Name</div><div class="di-value">${o.contact_name||'-'}</div></div>
        <div class="detail-item"><div class="di-label">Phone</div><div class="di-value mono">${o.phone||'-'}</div></div>
        <div class="detail-item"><div class="di-label">Email</div><div class="di-value">${o.email||'-'}</div></div>
        <div class="detail-item"><div class="di-label">Estimation Type</div><div class="di-value">${o.estimation_type||'-'}</div></div>
      </div>
    </div>
    <div class="detail-section">
      <h4>Financial & Status</h4>
      <div class="detail-grid">
        <div class="detail-item"><div class="di-label">Proposal Amount</div><div class="di-value mono fw-700 text-gold" style="font-size:18px;">₹${(o.proposal_amount||0).toLocaleString('en-IN')}</div></div>
        <div class="detail-item"><div class="di-label">Final Alignment</div><div class="di-value">${o.final_alignment||'-'}</div></div>
        <div class="detail-item"><div class="di-label">Completion Date</div><div class="di-value">${o.completion_date||'-'}</div></div>
        <div class="detail-item"><div class="di-label">Completion Status</div><div class="di-value">${o.completion_status||'-'}</div></div>
        <div class="detail-item"><div class="di-label">Payment Status</div><div class="di-value">${o.payment_status||'-'}</div></div>
        <div class="detail-item"><div class="di-label">Owner</div><div class="di-value">${owner?owner.name:'-'}</div></div>
      </div>
    </div>
    ${o.notes&&o.notes.length?`<div class="detail-section"><h4>Notes</h4>${o.notes.map(n=>`<div class="tl-note" style="margin-bottom:8px;"><strong>${n.by}</strong> — <span class="text-xs text-muted">${fmtDate(n.at)}</span><br>${n.text}</div>`).join('')}</div>`:''}
    ${canEditOpp(o)?`<div class="detail-section"><h4>Add Note</h4><div class="form-group"><textarea id="noteText" placeholder="Add a note or follow-up comment…"></textarea></div></div>`:''}
  `, [
    canEditOpp(o)?{label:'Edit',class:'btn-secondary',onclick:`closeModal();editOpportunity('${id}')`}:null,
    canEditOpp(o)?{label:'Add Note',class:'btn-primary',onclick:`addNoteToOpp('${id}')`}:null,
    {label:'Close',class:'btn-secondary',onclick:'closeModal()'}
  ].filter(Boolean), 'modal-lg');
}

function addNoteToOpp(id) {
  const text = document.getElementById('noteText')?.value.trim(); if(!text) return;
  const opps = DB.get('opportunities',[]);
  const idx = opps.findIndex(o=>o.id===id); if(idx<0) return;
  if(!opps[idx].notes) opps[idx].notes=[];
  opps[idx].notes.push({by:currentUser.name, at:new Date().toISOString(), text});
  DB.set('opportunities',opps);
  showToast('Note added.','success');
  closeModal();
  viewOpportunity(id);
}

function editOpportunity(id) {
  const opps = DB.get('opportunities',[]);
  const o = opps.find(x=>x.id===id); if(!o) return;
  openModal('Edit Opportunity', renderOppForm(o), [
    {label:'Save Changes',class:'btn-primary',onclick:`saveOpportunity('${id}')`},
    {label:'Cancel',class:'btn-secondary',onclick:'closeModal()'}
  ], 'modal-xl');
}

function openAddOpportunity() {
  openModal('Add New Opportunity', renderOppForm(null), [
    {label:'Submit for Approval',class:'btn-gold',onclick:`submitOppForApproval()`},
    {label:'Cancel',class:'btn-secondary',onclick:'closeModal()'}
  ], 'modal-xl');
}

function renderOppForm(o) {
  const v = o || {};
  return `
  <div class="grid-3">
    <div class="form-group"><label>Opp #</label><input id="fOppNo" type="number" value="${v.opp_no||''}" placeholder="Auto-assign if blank" /></div>
    <div class="form-group"><label>Source</label><input id="fSource" value="${v.source||''}" placeholder="Source person" /></div>
    <div class="form-group"><label>MSME Name *</label><input id="fMsme" value="${v.msme||''}" placeholder="Company name" required /></div>
  </div>
  <div class="form-group"><label>Description *</label><textarea id="fDesc">${v.description||''}</textarea></div>
  <div class="grid-3">
    <div class="form-group"><label>Technology</label><input id="fTech" value="${v.technology||''}" placeholder="e.g. AI, ERP, Automation" /></div>
    <div class="form-group"><label>District</label>
      <select id="fDistrict">
        ${['Baddi','Solan','Una','Sirmour','Shimla','Kangra','Mandi','Kullu','Hamirpur','Bilaspur','Chamba','Kinnaur','Lahaul & Spiti'].map(d=>`<option ${v.district===d?'selected':''}>${d}</option>`).join('')}
      </select>
    </div>
    <div class="form-group"><label>Location</label><input id="fLocation" value="${v.location||''}" placeholder="Town/area" /></div>
  </div>
  <div class="grid-3">
    <div class="form-group"><label>Contact Name</label><input id="fContact" value="${v.contact_name||''}" /></div>
    <div class="form-group"><label>Email</label><input id="fEmail" type="email" value="${v.email||''}" /></div>
    <div class="form-group"><label>Phone</label><input id="fPhone" value="${v.phone||''}" /></div>
  </div>
  <div class="grid-3">
    <div class="form-group"><label>Site Alignment</label>
      <select id="fSiteAlign">
        <option ${v.site_alignment==='Yes'?'selected':''}>Yes</option>
        <option ${v.site_alignment==='No'?'selected':''}>No</option>
      </select>
    </div>
    <div class="form-group"><label>Estimation Type</label>
      <select id="fEstType">
        <option ${v.estimation_type==='MBI'?'selected':''}>MBI ( Self Estimation )</option>
        <option ${v.estimation_type==='Supplier'?'selected':''}>Supplier</option>
      </select>
    </div>
    <div class="form-group"><label>Proposal Amount (₹)</label><input id="fAmount" type="number" value="${v.proposal_amount||0}" /></div>
  </div>
  <div class="grid-3">
    <div class="form-group"><label>Proposal Status</label>
      <select id="fProposalStatus">
        ${['Proposal Sent','Proposal Not Sent','Proposal Declined','POC Done','Proposal Rejected'].map(s=>`<option ${v.proposal_status===s?'selected':''}>${s}</option>`).join('')}
      </select>
    </div>
    <div class="form-group"><label>PO Status</label>
      <select id="fPoStatus">
        ${['PO not received','PO to be received','PO Received','PoC - FoC','Proposal Rejected'].map(s=>`<option ${v.po_status===s?'selected':''}>${s}</option>`).join('')}
      </select>
    </div>
    <div class="form-group"><label>Final Alignment</label>
      <select id="fFinalAlign">
        ${['Yes','Followups','No','TBD'].map(s=>`<option ${v.final_alignment===s?'selected':''}>${s}</option>`).join('')}
      </select>
    </div>
  </div>
  <div class="grid-3">
    <div class="form-group"><label>Completion Date</label><input id="fCompDate" value="${v.completion_date||''}" placeholder="e.g. 30/Apr/26" /></div>
    <div class="form-group"><label>Completion Status</label>
      <select id="fCompStatus">
        ${['','WIP','Completed','Delayed','Cancelled'].map(s=>`<option ${v.completion_status===s?'selected':''}>${s}</option>`).join('')}
      </select>
    </div>
    <div class="form-group"><label>Payment Status %</label><input id="fPayment" value="${v.payment_status||''}" placeholder="e.g. 50%, TBD" /></div>
  </div>
  <div class="form-group"><label>Supplier Name</label><input id="fSupplier" value="${v.supplier_name||''}" /></div>
  `;
}

function getFormData() {
  return {
    opp_no: parseInt(document.getElementById('fOppNo')?.value)||null,
    source: document.getElementById('fSource')?.value.trim()||'',
    msme: document.getElementById('fMsme')?.value.trim()||'',
    description: document.getElementById('fDesc')?.value.trim()||'',
    technology: document.getElementById('fTech')?.value.trim()||'',
    district: document.getElementById('fDistrict')?.value||'',
    location: document.getElementById('fLocation')?.value.trim()||'',
    contact_name: document.getElementById('fContact')?.value.trim()||'',
    email: document.getElementById('fEmail')?.value.trim()||'',
    phone: document.getElementById('fPhone')?.value.trim()||'',
    site_alignment: document.getElementById('fSiteAlign')?.value||'Yes',
    estimation_type: document.getElementById('fEstType')?.value||'MBI',
    proposal_amount: parseFloat(document.getElementById('fAmount')?.value)||0,
    proposal_status: document.getElementById('fProposalStatus')?.value||'Proposal Not Sent',
    po_status: document.getElementById('fPoStatus')?.value||'PO not received',
    final_alignment: document.getElementById('fFinalAlign')?.value||'',
    completion_date: document.getElementById('fCompDate')?.value.trim()||'',
    completion_status: document.getElementById('fCompStatus')?.value||'',
    payment_status: document.getElementById('fPayment')?.value.trim()||'',
    supplier_name: document.getElementById('fSupplier')?.value.trim()||'',
  };
}

function saveOpportunity(id) {
  const data = getFormData();
  if (!data.msme) { showToast('MSME name is required.','error'); return; }
  const opps = DB.get('opportunities',[]);
  const idx = opps.findIndex(o=>o.id===id);
  if (idx<0) return;
  opps[idx] = { ...opps[idx], ...data, updatedAt: new Date().toISOString() };
  if (!opps[idx].history) opps[idx].history=[];
  opps[idx].history.push({action:'Updated',by:currentUser.id,at:new Date().toISOString()});
  DB.set('opportunities',opps);
  markSheetDirty();
  showToast('Opportunity updated successfully!','success');
  closeModal();
  navigateTo('opportunities');
}

function submitOppForApproval() {
  const data = getFormData();
  if (!data.msme) { showToast('MSME name is required.','error'); return; }
  // Find approver (admin or manager)
  const users = DB.get('users',[]);
  let approverId;
  if (currentUser.role==='executive') approverId = currentUser.managerId;
  else approverId = users.find(u=>u.role==='admin')?.id;

  const approvals = DB.get('approvals',[]);
  approvals.push({
    id:'appr_'+Date.now(),
    type:'new_opportunity',
    data,
    submittedBy: currentUser.id,
    approverId,
    status:'pending',
    submittedAt: new Date().toISOString(),
    reviewedAt: null,
    reviewNote: ''
  });
  DB.set('approvals',approvals);
  showToast('Opportunity submitted for approval!','success');
  closeModal();
  buildSidebar();
}

// ========== SUBMIT OPPORTUNITY (executive self-service) ==========
function renderSubmitOpportunity() {
  return `
  <div class="card" style="max-width:900px;">
    <div class="alert alert-info mb-24">📌 Your submission will be reviewed by your manager before being added to the database.</div>
    ${renderOppForm(null)}
    <div class="flex-gap mt-24">
      <button class="btn btn-gold" onclick="submitOppForApproval()">📨 Submit for Approval</button>
      <button class="btn btn-secondary" onclick="clearOppForm()">Clear Form</button>
    </div>
  </div>`;
}

function clearOppForm() {
  ['fOppNo','fSource','fMsme','fDesc','fTech','fLocation','fContact','fEmail','fPhone','fAmount','fCompDate','fPayment','fSupplier'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});
}

// ============================================================
// APPROVALS PAGE
// ============================================================
function renderApprovals() {
  const all = DB.get('approvals',[]);
  const myApprovals = all.filter(a => canApprove(a));
  const pendingUsers = (currentUser.role==='admin'||currentUser.role==='manager') ? DB.get('pendingUsers',[]).filter(u=>u.status==='pending') : [];
  const users = DB.get('users',[]);

  const pending = myApprovals.filter(a=>a.status==='pending');
  const done = myApprovals.filter(a=>a.status!=='pending').slice(0,10);

  return `
  <div class="tabs" id="approvalTabs">
    <div class="tab active" onclick="switchApprovalTab('pending',this)">Pending (${pending.length})</div>
    ${currentUser.role==='admin'?`<div class="tab" onclick="switchApprovalTab('users',this)">User Requests (${pendingUsers.length})</div>`:''}
    <div class="tab" onclick="switchApprovalTab('history',this)">History (${done.length})</div>
  </div>

  <div id="approvalTabContent">
    ${pending.length===0&&pendingUsers.length===0?`<div class="empty-state"><div class="empty-icon">✅</div><h4>All caught up!</h4><p>No pending approvals at the moment.</p></div>`:''}
    <div id="tabPending">
      ${pending.map(a=>{
        const sub = users.find(u=>u.id===a.submittedBy);
        return `<div class="approval-card pending">
          <div class="flex-between mb-12">
            <div class="flex items-center gap-8">
              <span class="pill pill-gold">⏳ Pending</span>
              <span class="fw-600">${a.data?.msme||'Opportunity'}</span>
            </div>
            <span class="text-xs text-muted">${fmtDate(a.submittedAt)}</span>
          </div>
          <div class="text-sm mb-8"><strong>Submitted by:</strong> ${sub?sub.name:'Unknown'} (${sub?sub.role:''})</div>
          <div class="text-sm text-muted mb-12">${(a.data?.description||'').slice(0,100)}…</div>
          <div class="flex-gap">
            <div><span class="text-xs text-muted">District: </span><span class="text-sm">${a.data?.district||'-'}</span></div>
            <div><span class="text-xs text-muted">Amount: </span><span class="text-sm mono">₹${(a.data?.proposal_amount||0).toLocaleString('en-IN')}</span></div>
            <div><span class="text-xs text-muted">Tech: </span><span class="text-sm">${a.data?.technology||'-'}</span></div>
          </div>
          <div class="flex-gap mt-12">
            <button class="btn btn-success btn-sm" onclick="approveItem('${a.id}')">✔ Approve & Queue for Sheet Export</button>
            <button class="btn btn-danger btn-sm" onclick="rejectItem('${a.id}')">✕ Reject</button>
            <button class="btn btn-secondary btn-sm" onclick="previewApproval('${a.id}')">Preview</button>
          </div>
        </div>`;
      }).join('')}
    </div>
  </div>`;
}

async function switchApprovalTab(tab, el) {
  document.querySelectorAll('#approvalTabs .tab').forEach(t=>t.classList.remove('active'));
  el.classList.add('active');
  const cont = document.getElementById('tabPending');
  const all = DB.get('approvals',[]);
  const myApprovals = all.filter(a=>canApprove(a));
  const users = DB.get('users',[]);

  if (tab==='pending') {
    const pending = myApprovals.filter(a=>a.status==='pending');
    cont.innerHTML = pending.length===0?`<div class="empty-state"><div class="empty-icon">✅</div><h4>No pending approvals</h4></div>`:
      pending.map(a=>{const sub=users.find(u=>u.id===a.submittedBy); return `<div class="approval-card pending"><div class="flex-between mb-8"><span class="pill pill-gold">⏳ Pending</span><span class="text-xs text-muted">${fmtDate(a.submittedAt)}</span></div><div class="fw-600 mb-4">${a.data?.msme||'Opportunity'}</div><div class="text-sm text-muted mb-8">${(a.data?.description||'').slice(0,80)}…</div><div class="text-sm mb-8">By: ${sub?sub.name:'-'}</div><div class="flex-gap mt-8"><button class="btn btn-success btn-sm" onclick="approveItem('${a.id}')">✔ Approve</button><button class="btn btn-danger btn-sm" onclick="rejectItem('${a.id}')">✕ Reject</button></div></div>`;}).join('');
  } else if (tab==='users') {
    // Try server-first for pending users (admin only)
    let pu = DB.get('pendingUsers',[]).filter(u=>u.status==='pending');
    if (currentUser.role==='admin') {
      try {
        const token = DB.get('authToken', null);
        const resp = await fetch('/api/pending-users', { headers: { 'Authorization': token?('Bearer '+token):'' } });
        if (resp.ok) {
          const data = await resp.json();
          if (data && data.users) {
            pu = data.users.map(u => ({ id: u.id, name: u.name, email: u.email, role: u.role, dept: u.dept, phone: u.phone, status: u.status, requestedAt: u.created_at, avatar: u.avatar, color: u.color }));
          }
        }
      } catch (e) {
        console.warn('Failed to fetch pending users from server', e);
      }
    }
    cont.innerHTML = pu.length===0?`<div class="empty-state"><div class="empty-icon">👤</div><h4>No pending user requests</h4></div>`:
      pu.map(u=>`<div class="approval-card pending"><div class="flex-between mb-8"><span class="pill pill-gold">⏳ User Request</span><span class="text-xs text-muted">${fmtDate(u.requestedAt)}</span></div><div class="fw-600 mb-4">${u.name} — <span class="pill pill-${u.role==='manager'?'blue':'green'}">${u.role}</span></div><div class="text-sm text-muted mb-4">${u.email} | ${u.phone}</div><div class="text-sm mb-8">Dept: ${u.dept}</div><div class="flex-gap mt-8"><button class="btn btn-success btn-sm" onclick="approveUser('${u.id}')">✔ Approve User</button><button class="btn btn-danger btn-sm" onclick="rejectUser('${u.id}')">✕ Reject</button></div></div>`).join('');
  } else if (tab==='history') {
    const done = myApprovals.filter(a=>a.status!=='pending').slice(0,20);
    cont.innerHTML = done.length===0?`<div class="empty-state"><div class="empty-icon">📋</div><h4>No history yet</h4></div>`:
      done.map(a=>{const sub=users.find(u=>u.id===a.submittedBy); return `<div class="approval-card ${a.status}"><div class="flex-between mb-8">${a.status==='approved'?`<span class="pill pill-green">✔ Approved</span>`:`<span class="pill pill-red">✕ Rejected</span>`}<span class="text-xs text-muted">${fmtDate(a.reviewedAt||a.submittedAt)}</span></div><div class="fw-600 mb-4">${a.data?.msme||'Opportunity'}</div><div class="text-sm text-muted">By: ${sub?sub.name:'-'}</div>${a.reviewNote?`<div class="tl-note mt-8">${a.reviewNote}</div>`:''}</div>`;}).join('');
  }
}

function approveItem(id) {
  const approvals = DB.get('approvals',[]);
  const idx = approvals.findIndex(a=>a.id===id); if(idx<0) return;
  approvals[idx].status = 'approved';
  approvals[idx].reviewedAt = new Date().toISOString();
  approvals[idx].reviewedBy = currentUser.id;
  // Push to opportunities
  const opps = DB.get('opportunities',[]);
  const newOpp = {
    ...approvals[idx].data,
    id: 'opp_'+Date.now(),
    createdAt: new Date().toISOString(),
    createdBy: approvals[idx].submittedBy,
    updatedAt: new Date().toISOString(),
    notes: [],
    history: [{action:'Approved by '+currentUser.name, by:currentUser.id, at:new Date().toISOString()}]
  };
  if (!newOpp.opp_no) newOpp.opp_no = opps.length + 1;
  opps.push(newOpp);
  DB.set('opportunities', opps);
  DB.set('approvals', approvals);
  showToast('Approved! Opportunity added to database.','success');
  buildSidebar();
  // Mark the linked sheet workspace as needing a fresh export
  autoSyncToSheets([newOpp]);
  navigateTo('approvals');
}

function rejectItem(id) {
  openModal('Reject Opportunity', `
    <div class="form-group"><label>Rejection Reason (optional)</label><textarea id="rejectNote" placeholder="Explain why this is being rejected…"></textarea></div>
  `, [{label:'Confirm Reject', class:'btn-danger', onclick:`confirmReject('${id}')`},{label:'Cancel',class:'btn-secondary',onclick:'closeModal()'}]);
}

function confirmReject(id) {
  const note = document.getElementById('rejectNote')?.value.trim()||'';
  const approvals = DB.get('approvals',[]);
  const idx = approvals.findIndex(a=>a.id===id); if(idx<0) return;
  approvals[idx].status='rejected';
  approvals[idx].reviewedAt=new Date().toISOString();
  approvals[idx].reviewedBy=currentUser.id;
  approvals[idx].reviewNote=note;
  DB.set('approvals',approvals);
  showToast('Opportunity rejected.','info');
  closeModal();
  buildSidebar();
  navigateTo('approvals');
}

async function approveUser(uid) {
  const pending = DB.get('pendingUsers',[]);
  const u = pending.find(x=>x.id===uid); if(!u) return;

  // Try to migrate and approve on server (admin-only API)
  try {
    const token = DB.get('authToken', null);
    const resp = await fetch('/api/import-user', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': token?('Bearer '+token):'' },
      body: JSON.stringify({ name: u.name, email: u.email, password: u.password, phone: u.phone, role: u.role, dept: u.dept, status: 'active', avatar: u.avatar, color: u.color })
    });
    const data = await resp.json();
    if (resp.ok && data && data.user) {
      const users = DB.get('users',[]);
      users.push(data.user);
      DB.set('users', users);
      // remove from pending
      const idx = pending.findIndex(x=>x.id===uid);
      if (idx >= 0) pending.splice(idx,1);
      DB.set('pendingUsers', pending);
      showToast(`User ${u.name} approved and migrated to server.`, 'success');
      buildSidebar();
      navigateTo('approvals');
      return;
    } else {
      console.warn('Server import-user failed', data);
      // fall through to local fallback
    }
  } catch (e) {
    console.warn('approveUser server call failed', e);
  }

  // Local fallback (legacy behavior)
  const users = DB.get('users',[]);
  users.push({ ...u, status:'active', id:'u_'+Date.now(), managerId: currentUser.role==='admin'?users.find(m=>m.role==='manager')?.id||null:currentUser.id });
  const idx = pending.findIndex(x=>x.id===uid);
  if (idx >= 0) pending.splice(idx,1);
  DB.set('users',users);
  DB.set('pendingUsers',pending);
  showToast(`User ${u.name} approved and activated!`,'success');
  buildSidebar();
  navigateTo('approvals');
}

async function rejectUser(uid) {
  const pending = DB.get('pendingUsers',[]);
  const idx = pending.findIndex(x=>x.id===uid); if(idx<0) return;
  const u = pending[idx];

  // Try to mark rejected on server if possible
  try {
    const token = DB.get('authToken', null);
    const resp = await fetch('/api/approve-user', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': token?('Bearer '+token):'' },
      body: JSON.stringify({ id: u.id, action: 'reject' })
    });
    if (resp.ok) {
      // remove from local pending
      pending.splice(idx,1);
      DB.set('pendingUsers', pending);
      showToast('User request rejected on server.','info');
      buildSidebar();
      navigateTo('approvals');
      return;
    }
  } catch (e) {
    console.warn('rejectUser server call failed', e);
  }

  // Local fallback
  pending[idx].status='rejected';
  DB.set('pendingUsers',pending);
  showToast('User request rejected.','info');
  buildSidebar();
  navigateTo('approvals');
}

function previewApproval(id) {
  const approvals = DB.get('approvals',[]);
  const a = approvals.find(x=>x.id===id); if(!a) return;
  const d = a.data||{};
  openModal('Approval Preview', `
    <div class="detail-grid">
      <div class="detail-item"><div class="di-label">MSME</div><div class="di-value fw-600">${d.msme||'-'}</div></div>
      <div class="detail-item"><div class="di-label">Technology</div><div class="di-value">${d.technology||'-'}</div></div>
      <div class="detail-item"><div class="di-label">District</div><div class="di-value">${d.district||'-'}</div></div>
      <div class="detail-item"><div class="di-label">Amount</div><div class="di-value mono fw-600 text-gold">₹${(d.proposal_amount||0).toLocaleString('en-IN')}</div></div>
      <div class="detail-item"><div class="di-label">PO Status</div><div class="di-value">${d.po_status||'-'}</div></div>
      <div class="detail-item"><div class="di-label">Contact</div><div class="di-value">${d.contact_name||'-'}</div></div>
    </div>
    <div class="mt-16"><div class="di-label mb-4">Description</div><div class="panel" style="font-size:13px;color:var(--text2);">${d.description||'-'}</div></div>
  `, [{label:'Approve',class:'btn-success',onclick:`closeModal();approveItem('${id}')`},{label:'Reject',class:'btn-danger',onclick:`closeModal();rejectItem('${id}')`},{label:'Close',class:'btn-secondary',onclick:'closeModal()'}]);
}

// ============================================================
// TARGETS PAGE
// ============================================================
function renderTargets() {
  const targets = DB.get('targets',[]);
  const users = DB.get('users',[]).filter(u=>u.status==='active');
  const opps = DB.get('opportunities',[]);

  let myTargets, canAssign=false, assignableUsers=[];
  if (currentUser.role==='admin') {
    myTargets = targets;
    canAssign = true;
    assignableUsers = users.filter(u=>u.role!=='admin');
  } else if (currentUser.role==='manager') {
    const subs = getSubordinates(currentUser.id);
    assignableUsers = subs;
    myTargets = targets.filter(t => t.assignedTo===currentUser.id || subs.some(s=>s.id===t.assignedTo));
    canAssign = true;
  } else {
    myTargets = targets.filter(t=>t.assignedTo===currentUser.id);
  }

  return `
  ${canAssign?`
  <div class="section-header">
    <h3 style="font-size:16px;">Targets Overview</h3>
    <button class="btn btn-primary btn-sm" onclick="openAssignTarget()">+ Assign Target</button>
  </div>`:'<div class="section-header"><h3>My Targets</h3></div>'}

  ${myTargets.length===0?`<div class="empty-state"><div class="empty-icon">🎯</div><h4>No targets assigned yet</h4><p>${canAssign?'Click "Assign Target" to set goals':'Your manager has not assigned targets yet'}</p></div>`:''}

  <div id="targetsList">
  ${myTargets.map(t=>{
    const assignee = users.find(u=>u.id===t.assignedTo);
    const assignedBy = users.find(u=>u.id===t.assignedBy);
    const uOpps = opps.filter(o=>o.createdBy===t.assignedTo);
    const oppPct = Math.min(100, t.oppTarget>0?Math.round((uOpps.length/t.oppTarget)*100):0);
    const valPct = Math.min(100, t.valueTarget>0?Math.round((uOpps.reduce((s,o)=>s+(o.proposal_amount||0),0)/t.valueTarget)*100):0);
    const poPct = Math.min(100, t.poTarget>0?Math.round((uOpps.filter(o=>o.po_status==='PO Received').length/t.poTarget)*100):0);

    return `<div class="target-card mb-16">
      <div class="target-header">
        <div>
          <div class="target-person">${assignee?assignee.name:'Unknown'} <span class="pill pill-${assignee?.role==='manager'?'blue':'green'} text-xs">${assignee?.role||''}</span></div>
          <div class="target-period text-muted">${t.period} · Assigned by ${assignedBy?assignedBy.name:'Admin'}</div>
        </div>
        <div class="flex-gap">
          <span class="pill ${t.status==='active'?'pill-green':'pill-gray'}">${t.status}</span>
          ${canAssign?`<button class="btn btn-xs btn-secondary" onclick="editTarget('${t.id}')">Edit</button>`:''}
        </div>
      </div>
      <div class="target-meta">
        <div class="target-meta-item">
          <div class="tm-lbl">Opp Target</div>
          <div class="tm-val">${t.oppTarget||'-'}</div>
        </div>
        <div class="target-meta-item">
          <div class="tm-lbl">Achieved</div>
          <div class="tm-val text-green">${uOpps.length}</div>
        </div>
        <div class="target-meta-item">
          <div class="tm-lbl">Value Target</div>
          <div class="tm-val">₹${(t.valueTarget||0).toLocaleString('en-IN')}</div>
        </div>
        <div class="target-meta-item">
          <div class="tm-lbl">Pipeline Val</div>
          <div class="tm-val text-accent">₹${uOpps.reduce((s,o)=>s+(o.proposal_amount||0),0).toLocaleString('en-IN')}</div>
        </div>
        <div class="target-meta-item">
          <div class="tm-lbl">PO Target</div>
          <div class="tm-val">${t.poTarget||'-'}</div>
        </div>
        <div class="target-meta-item">
          <div class="tm-lbl">PO Got</div>
          <div class="tm-val text-gold">${uOpps.filter(o=>o.po_status==='PO Received').length}</div>
        </div>
      </div>
      <div class="flex-col gap-8">
        <div>
          <div class="flex-between mb-4"><span class="text-xs text-muted">Opportunities (${uOpps.length}/${t.oppTarget||0})</span><span class="text-xs mono">${oppPct}%</span></div>
          <div class="progress-wrap"><div class="progress-bar progress-blue" style="width:${oppPct}%"></div></div>
        </div>
        <div>
          <div class="flex-between mb-4"><span class="text-xs text-muted">Pipeline Value</span><span class="text-xs mono">${valPct}%</span></div>
          <div class="progress-wrap"><div class="progress-bar progress-gold" style="width:${valPct}%"></div></div>
        </div>
        <div>
          <div class="flex-between mb-4"><span class="text-xs text-muted">POs Received (${uOpps.filter(o=>o.po_status==='PO Received').length}/${t.poTarget||0})</span><span class="text-xs mono">${poPct}%</span></div>
          <div class="progress-wrap"><div class="progress-bar progress-green" style="width:${poPct}%"></div></div>
        </div>
      </div>
      ${t.notes?`<div class="tl-note mt-12">${t.notes}</div>`:''}
    </div>`;
  }).join('')}
  </div>`;
}

function openAssignTarget() {
  const users = DB.get('users',[]).filter(u=>u.status==='active');
  let assignable;
  if (currentUser.role==='admin') assignable = users.filter(u=>u.role!=='admin');
  else assignable = getSubordinates(currentUser.id);

  openModal('Assign Target', `
    <div class="form-group"><label>Assign To *</label>
      <select id="tAssignTo">
        ${assignable.map(u=>`<option value="${u.id}">${u.name} (${u.role} - ${u.dept})</option>`).join('')}
      </select>
    </div>
    <div class="grid-2">
      <div class="form-group"><label>Period *</label><input id="tPeriod" placeholder="e.g. Q1 FY26, Apr-Jun 2026" /></div>
      <div class="form-group"><label>Status</label>
        <select id="tStatus"><option value="active">Active</option><option value="draft">Draft</option><option value="closed">Closed</option></select>
      </div>
    </div>
    <div class="grid-3">
      <div class="form-group"><label>Opp Target (count)</label><input id="tOppTarget" type="number" placeholder="e.g. 30" /></div>
      <div class="form-group"><label>Value Target (₹)</label><input id="tValueTarget" type="number" placeholder="e.g. 5000000" /></div>
      <div class="form-group"><label>PO Target (count)</label><input id="tPoTarget" type="number" placeholder="e.g. 10" /></div>
    </div>
    <div class="form-group"><label>Notes / KPIs</label><textarea id="tNotes" placeholder="Any additional instructions or KPIs…"></textarea></div>
  `, [
    {label:'Assign Target', class:'btn-gold', onclick:'saveTarget(null)'},
    {label:'Cancel', class:'btn-secondary', onclick:'closeModal()'}
  ]);
}

function editTarget(id) {
  const targets = DB.get('targets',[]);
  const t = targets.find(x=>x.id===id); if(!t) return;
  const users = DB.get('users',[]).filter(u=>u.status==='active');
  let assignable = currentUser.role==='admin' ? users.filter(u=>u.role!=='admin') : getSubordinates(currentUser.id);

  openModal('Edit Target', `
    <div class="form-group"><label>Assign To</label>
      <select id="tAssignTo">${assignable.map(u=>`<option value="${u.id}" ${u.id===t.assignedTo?'selected':''}>${u.name} (${u.role})</option>`).join('')}</select>
    </div>
    <div class="grid-2">
      <div class="form-group"><label>Period</label><input id="tPeriod" value="${t.period||''}" /></div>
      <div class="form-group"><label>Status</label><select id="tStatus"><option ${t.status==='active'?'selected':''} value="active">Active</option><option ${t.status==='draft'?'selected':''} value="draft">Draft</option><option ${t.status==='closed'?'selected':''} value="closed">Closed</option></select></div>
    </div>
    <div class="grid-3">
      <div class="form-group"><label>Opp Target</label><input id="tOppTarget" type="number" value="${t.oppTarget||''}" /></div>
      <div class="form-group"><label>Value Target (₹)</label><input id="tValueTarget" type="number" value="${t.valueTarget||''}" /></div>
      <div class="form-group"><label>PO Target</label><input id="tPoTarget" type="number" value="${t.poTarget||''}" /></div>
    </div>
    <div class="form-group"><label>Notes</label><textarea id="tNotes">${t.notes||''}</textarea></div>
  `, [
    {label:'Save', class:'btn-primary', onclick:`saveTarget('${id}')`},
    {label:'Cancel', class:'btn-secondary', onclick:'closeModal()'}
  ]);
}

function saveTarget(existingId) {
  const assignedTo = document.getElementById('tAssignTo')?.value;
  const period = document.getElementById('tPeriod')?.value.trim();
  if (!assignedTo||!period) { showToast('Please fill required fields.','error'); return; }
  const targets = DB.get('targets',[]);
  const tData = {
    assignedTo, period,
    oppTarget: parseInt(document.getElementById('tOppTarget')?.value)||0,
    valueTarget: parseFloat(document.getElementById('tValueTarget')?.value)||0,
    poTarget: parseInt(document.getElementById('tPoTarget')?.value)||0,
    status: document.getElementById('tStatus')?.value||'active',
    notes: document.getElementById('tNotes')?.value.trim()||'',
    assignedBy: currentUser.id,
    updatedAt: new Date().toISOString()
  };
  if (existingId) {
    const idx = targets.findIndex(t=>t.id===existingId);
    if (idx>=0) targets[idx] = {...targets[idx], ...tData};
  } else {
    targets.push({...tData, id:'tgt_'+Date.now(), createdAt:new Date().toISOString()});
  }
  DB.set('targets',targets);
  showToast('Target saved!','success');
  closeModal();
  navigateTo('targets');
}

// ============================================================
// TEAM PAGE
// ============================================================
function renderTeam() {
  const visibleUsers = getVisibleUsers().filter(u=>u.id!==currentUser.id);
  const opps = DB.get('opportunities',[]);
  const targets = DB.get('targets',[]);

  return `
  <div class="section-header mb-24">
    <h3>Team Members (${visibleUsers.length})</h3>
    ${currentUser.role==='admin'?`<button class="btn btn-secondary btn-sm" onclick="navigateTo('users')">Manage All Users →</button>`:''}
  </div>
  <div class="grid-2">
    ${visibleUsers.map(u=>{
      const uOpps = opps.filter(o=>o.createdBy===u.id);
      const uVal = uOpps.reduce((s,o)=>s+(o.proposal_amount||0),0);
      const uPO = uOpps.filter(o=>o.po_status==='PO Received').length;
      const uWIP = uOpps.filter(o=>o.completion_status==='WIP').length;
      const uTarget = targets.find(t=>t.assignedTo===u.id&&t.status==='active');
      const oppPct = uTarget ? Math.min(100,Math.round((uOpps.length/(uTarget.oppTarget||1))*100)) : null;
      const mgrName = DB.get('users',[]).find(x=>x.id===u.managerId)?.name||'-';

      return `<div class="user-card">
        <div class="user-card-top">
          <div class="user-card-avatar" style="background:${u.color||'var(--accent3)'};">${u.avatar}</div>
          <div class="user-card-info">
            <div class="name">${u.name}</div>
            <div class="email">${u.email}</div>
            <div class="flex-gap mt-4"><span class="pill pill-${u.role==='manager'?'blue':'green'} text-xs">${u.role}</span><span class="pill pill-gray text-xs">${u.dept}</span></div>
          </div>
        </div>
        <div class="divider" style="margin:12px 0;"></div>
        <div class="user-card-stats">
          <div class="user-stat"><div class="val text-accent">${uOpps.length}</div><div class="lbl">Opps</div></div>
          <div class="user-stat"><div class="val text-green">${uPO}</div><div class="lbl">PO Got</div></div>
          <div class="user-stat"><div class="val text-gold">${uWIP}</div><div class="lbl">WIP</div></div>
          <div class="user-stat"><div class="val text-muted mono" style="font-size:13px;">₹${formatLakh(uVal)}</div><div class="lbl">Value</div></div>
        </div>
        ${uTarget?`
        <div class="mt-12">
          <div class="flex-between mb-6"><span class="text-xs text-muted">Target: ${uTarget.period}</span><span class="text-xs mono">${oppPct}%</span></div>
          <div class="progress-wrap"><div class="progress-bar ${oppPct>=100?'progress-green':oppPct>=50?'progress-gold':'progress-blue'}" style="width:${oppPct}%"></div></div>
        </div>`:''}
        <div class="flex-gap mt-12">
          <button class="btn btn-secondary btn-xs" onclick="viewUserOpps('${u.id}','${u.name}')">View Opps</button>
          ${(currentUser.role==='admin'||currentUser.role==='manager')?`<button class="btn btn-xs" style="background:rgba(245,158,11,0.15);color:var(--gold2);border:1px solid rgba(245,158,11,0.3);" onclick="openAssignTargetTo('${u.id}')">Set Target</button>`:''}
        </div>
      </div>`;
    }).join('')}
  </div>`;
}

function viewUserOpps(uid, name) {
  const userOpps = DB.get('opportunities',[]).filter(o=>o.createdBy===uid);
  openModal(`${name}'s Opportunities (${userOpps.length})`, `
    <div class="stats-grid" style="margin-bottom:16px;">
      <div class="stat-card stat-blue"><div class="stat-value">${userOpps.length}</div><div class="stat-label">Total</div></div>
      <div class="stat-card stat-gold"><div class="stat-value">₹${formatLakh(userOpps.reduce((s,o)=>s+(o.proposal_amount||0),0))}</div><div class="stat-label">Pipeline</div></div>
      <div class="stat-card stat-green"><div class="stat-value">${userOpps.filter(o=>o.po_status==='PO Received').length}</div><div class="stat-label">PO Received</div></div>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>#</th><th>MSME</th><th>Technology</th><th>Amount</th><th>PO Status</th></tr></thead>
        <tbody>
          ${userOpps.map(o=>`<tr><td class="mono text-sm">${o.opp_no||'-'}</td><td class="fw-600">${o.msme}</td><td>${o.technology||'-'}</td><td class="mono text-sm">₹${(o.proposal_amount||0).toLocaleString('en-IN')}</td><td>${poPill(o.po_status)}</td></tr>`).join('')}
        </tbody>
      </table>
    </div>
  `, [{label:'Close',class:'btn-secondary',onclick:'closeModal()'}], 'modal-lg');
}

function openAssignTargetTo(uid) {
  const u = DB.get('users',[]).find(x=>x.id===uid); if(!u) return;
  openModal(`Assign Target to ${u.name}`, `
    <div class="grid-2">
      <div class="form-group"><label>Period *</label><input id="tPeriod" placeholder="e.g. Q1 FY26" /></div>
      <div class="form-group"><label>Status</label><select id="tStatus"><option value="active">Active</option><option value="draft">Draft</option></select></div>
    </div>
    <div class="grid-3">
      <div class="form-group"><label>Opp Target</label><input id="tOppTarget" type="number" /></div>
      <div class="form-group"><label>Value Target (₹)</label><input id="tValueTarget" type="number" /></div>
      <div class="form-group"><label>PO Target</label><input id="tPoTarget" type="number" /></div>
    </div>
    <input type="hidden" id="tAssignTo" value="${uid}" />
    <div class="form-group"><label>Notes</label><textarea id="tNotes"></textarea></div>
  `, [{label:'Assign',class:'btn-gold',onclick:'saveTarget(null)'},{label:'Cancel',class:'btn-secondary',onclick:'closeModal()'}]);
}

// ============================================================
// USERS PAGE (Admin only)
// ============================================================
function renderUsers() {
  const users = DB.get('users',[]);
  const pending = DB.get('pendingUsers',[]).filter(u=>u.status==='pending');

  return `
  <div class="section-header mb-16">
    <h3>All Users (${users.filter(u=>u.status==='active').length} active)</h3>
    <button class="btn btn-primary btn-sm" onclick="openAddUser()">+ Add User</button>
  </div>
  ${pending.length?`<div class="alert alert-warning mb-16">⚠ ${pending.length} user registration request(s) pending approval. <a style="color:var(--gold2);cursor:pointer;" onclick="navigateTo('approvals')">Review Now →</a></div>`:''}
  <div class="table-wrap mb-24">
    <table>
      <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Dept/Zone</th><th>Reports To</th><th>Opps</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>
        ${users.map(u=>{
          const mgr = users.find(x=>x.id===u.managerId);
          const uOpps = DB.get('opportunities',[]).filter(o=>o.createdBy===u.id).length;
          return `<tr>
            <td><div class="flex items-center gap-8"><div class="user-avatar" style="width:28px;height:28px;font-size:10px;background:${u.color||'var(--accent3)'};">${u.avatar}</div><span class="fw-600">${u.name}</span></div></td>
            <td class="text-sm text-muted">${u.email}</td>
            <td><span class="pill pill-${u.role==='admin'?'gold':u.role==='manager'?'blue':'green'}">${u.role}</span></td>
            <td>${u.dept||'-'}</td>
            <td>${mgr?mgr.name:'-'}</td>
            <td class="fw-600 text-accent">${uOpps}</td>
            <td><span class="pill ${u.status==='active'?'pill-green':'pill-red'}">${u.status}</span></td>
            <td>
              ${u.id!==currentUser.id?`<div class="flex-gap">
                <button class="btn btn-secondary btn-xs" onclick="editUser('${u.id}')">Edit</button>
                <button class="btn btn-xs ${u.status==='active'?'btn-danger':'btn-success'}" onclick="toggleUser('${u.id}')">${u.status==='active'?'Disable':'Enable'}</button>
              </div>`:'<span class="text-xs text-muted">You</span>'}
            </td>
          </tr>`;
        }).join('')}
      </tbody>
    </table>
  </div>`;
}

function openAddUser() {
  const users = DB.get('users',[]).filter(u=>u.status==='active');
  openModal('Add New User', `
    <div class="grid-2">
      <div class="form-group"><label>Full Name *</label><input id="uName" /></div>
      <div class="form-group"><label>Email *</label><input id="uEmail" type="email" /></div>
    </div>
    <div class="grid-2">
      <div class="form-group"><label>Password *</label><input id="uPass" type="password" /></div>
      <div class="form-group"><label>Phone</label><input id="uPhone" /></div>
    </div>
    <div class="grid-2">
      <div class="form-group"><label>Role *</label>
        <select id="uRole" onchange="updateManagerOptions()">
          <option value="executive">Executive</option>
          <option value="manager">Manager</option>
          <option value="admin">Admin</option>
        </select>
      </div>
      <div class="form-group"><label>Department/Zone</label><input id="uDept" /></div>
    </div>
    <div class="form-group"><label>Reports To (Manager)</label>
      <select id="uManagerId">
        <option value="">-- None --</option>
        ${users.filter(u=>u.role==='manager'||u.role==='admin').map(u=>`<option value="${u.id}">${u.name} (${u.role})</option>`).join('')}
      </select>
    </div>
  `, [{label:'Create User',class:'btn-primary',onclick:'saveNewUser()'},{label:'Cancel',class:'btn-secondary',onclick:'closeModal()'}]);
}

function saveNewUser() {
  const name=document.getElementById('uName')?.value.trim();
  const email=document.getElementById('uEmail')?.value.trim();
  const pass=document.getElementById('uPass')?.value;
  const role=document.getElementById('uRole')?.value;
  const dept=document.getElementById('uDept')?.value.trim();
  const phone=document.getElementById('uPhone')?.value.trim();
  const mgrId=document.getElementById('uManagerId')?.value||null;
  if(!name||!email||!pass) { showToast('Fill all required fields.','error'); return; }
  const users=DB.get('users',[]);
  if(users.find(u=>u.email===email)) { showToast('Email already exists.','error'); return; }
  users.push({id:'u_'+Date.now(), name, email, password:pass, role, dept, phone, status:'active', managerId:mgrId||null, createdAt:new Date().toISOString(), avatar:name.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2), color:randomColor()});
  DB.set('users',users);
  showToast('User created successfully!','success');
  closeModal();
  navigateTo('users');
}

function editUser(uid) {
  const users=DB.get('users',[]);
  const u=users.find(x=>x.id===uid); if(!u) return;
  const mgrs=users.filter(x=>x.role==='manager'||x.role==='admin');
  openModal('Edit User: '+u.name, `
    <div class="grid-2">
      <div class="form-group"><label>Full Name</label><input id="uName" value="${u.name}" /></div>
      <div class="form-group"><label>Email</label><input id="uEmail" value="${u.email}" /></div>
    </div>
    <div class="grid-2">
      <div class="form-group"><label>New Password (leave blank to keep)</label><input id="uPass" type="password" placeholder="New password…" /></div>
      <div class="form-group"><label>Phone</label><input id="uPhone" value="${u.phone||''}" /></div>
    </div>
    <div class="grid-2">
      <div class="form-group"><label>Role</label>
        <select id="uRole">
          ${['executive','manager','admin'].map(r=>`<option ${u.role===r?'selected':''} value="${r}">${r}</option>`).join('')}
        </select>
      </div>
      <div class="form-group"><label>Department</label><input id="uDept" value="${u.dept||''}" /></div>
    </div>
    <div class="form-group"><label>Reports To</label>
      <select id="uManagerId">
        <option value="">-- None --</option>
        ${mgrs.filter(m=>m.id!==uid).map(m=>`<option value="${m.id}" ${u.managerId===m.id?'selected':''}>${m.name} (${m.role})</option>`).join('')}
      </select>
    </div>
    <div class="form-group"><label>Avatar Color</label>
      <div class="flex-gap">
        ${['#3b82f6','#10b981','#f59e0b','#8b5cf6','#ef4444','#f97316','#06b6d4','#ec4899'].map(c=>`<div onclick="selectColor('${c}',this)" style="width:28px;height:28px;border-radius:50%;background:${c};cursor:pointer;border:3px solid ${u.color===c?'#fff':'transparent'};"></div>`).join('')}
      </div>
    </div>
  `, [{label:'Save Changes',class:'btn-primary',onclick:`saveEditUser('${uid}')`},{label:'Cancel',class:'btn-secondary',onclick:'closeModal()'}]);
  window._editUserColor = u.color;
}
function selectColor(c,el) {
  window._editUserColor=c;
  document.querySelectorAll('[onclick^="selectColor"]').forEach(x=>x.style.border='3px solid transparent');
  el.style.border='3px solid #fff';
}

function saveEditUser(uid) {
  const users=DB.get('users',[]);
  const idx=users.findIndex(u=>u.id===uid); if(idx<0) return;
  const pass=document.getElementById('uPass')?.value;
  users[idx].name=document.getElementById('uName')?.value.trim()||users[idx].name;
  users[idx].email=document.getElementById('uEmail')?.value.trim()||users[idx].email;
  if(pass) users[idx].password=pass;
  users[idx].phone=document.getElementById('uPhone')?.value.trim()||'';
  users[idx].role=document.getElementById('uRole')?.value||users[idx].role;
  users[idx].dept=document.getElementById('uDept')?.value.trim()||'';
  users[idx].managerId=document.getElementById('uManagerId')?.value||null;
  users[idx].avatar=users[idx].name.split(' ').map(w=>w[0]).join('').toUpperCase().slice(0,2);
  if(window._editUserColor) users[idx].color=window._editUserColor;
  DB.set('users',users);
  showToast('User updated!','success');
  closeModal();
  navigateTo('users');
}

function toggleUser(uid) {
  const users=DB.get('users',[]);
  const idx=users.findIndex(u=>u.id===uid); if(idx<0) return;
  users[idx].status = users[idx].status==='active'?'disabled':'active';
  DB.set('users',users);
  showToast(`User ${users[idx].status}.`,'info');
  navigateTo('users');
}

// ============================================================
// SETTINGS PAGE (Admin only)
// ============================================================
function renderSettings() {
  const gs = DB.get('gsConfig', {url:'',webhookUrl:'',sheetName:'Opportunities'});
  return `
  <div style="max-width:700px;">
    <div class="gs-config">
      <div class="flex-between mb-16">
        <h3>Google Sheets Integration</h3>
        <div class="gs-status">
          <div class="gs-dot ${gs.url?'connected':'disconnected'}"></div>
          <span class="text-sm">${gs.url?(gs.webhookUrl?'Connected':'Link saved'):'Not configured'}</span>
        </div>
      </div>
      <div class="alert alert-info mb-16">
        <div>
          <strong>How to connect:</strong> Paste your Google Sheet share link to save and open the sheet from here.
          Add an Apps Script web app URL only if you want one-click direct sync into Google Sheets.
        </div>
      </div>
      <div class="form-group">
        <label>Google Sheet Link</label>
        <input id="gsUrl" value="${gs.url||''}" placeholder="https://docs.google.com/spreadsheets/d/…" />
      </div>
      <div class="form-group">
        <label>Apps Script Web App URL (optional, for direct sync)</label>
        <input id="gsWebhook" value="${gs.webhookUrl||''}" placeholder="https://script.google.com/macros/s/…/exec" />
      </div>
      <div class="form-group">
        <label>Google Sheet Name / Tab</label>
        <input id="gsSheet" value="${gs.sheetName||'Opportunities'}" placeholder="Sheet tab name" />
      </div>
      <button class="btn btn-primary" onclick="saveGsConfig()">Save Configuration</button>
      ${gs.url||gs.webhookUrl?`
      <button class="btn btn-success" style="margin-left:10px;" onclick="testSyncAll()">${gs.webhookUrl?'Test Sync All Data':'Export CSV for Sheet'}</button>
      <a href="${gs.url||'#'}" target="_blank" class="btn btn-secondary" style="margin-left:10px;text-decoration:none;">Open Sheet →</a>
      `:''}
    </div>

    <div class="card mb-24">
      <h3 class="mb-16">Role Permissions Matrix</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Permission</th><th>Admin</th><th>Manager</th><th>Executive</th></tr></thead>
          <tbody>
            ${[
              ['View All Opportunities','✔','Only team','Only own'],
              ['Add Opportunity','✔ Direct','✔ Direct','Submit for approval'],
              ['Edit Opportunity','✔','✔ team','Only own'],
              ['Approve/Reject Submissions','✔','From team','✗'],
              ['View All Dashboards','✔','Team only','Self only'],
              ['Assign Targets','✔','To executives','✗'],
              ['Receive Targets','✗','From admin','From manager'],
              ['Manage Users','✔','✗','✗'],
              ['Configure Google Sheets','✔','✗','✗'],
              ['Sync to Google Sheets','✔','✗','✗'],
            ].map(([p,a,m,e])=>`<tr><td class="fw-600">${p}</td><td class="text-green">${a}</td><td class="text-accent">${m}</td><td class="text-muted">${e}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <h3 class="mb-16">Data Management</h3>
      <div class="flex-gap flex-wrap">
        <button class="btn btn-secondary btn-sm" onclick="exportData()">📥 Export All Data (JSON)</button>
        <button class="btn btn-secondary btn-sm" onclick="exportCSV()">📊 Export Opportunities (CSV)</button>
        <button class="btn btn-danger btn-sm" onclick="confirmReset()">⚠ Reset All Data</button>
      </div>
    </div>
  </div>`;
}

function saveGsConfig() {
  const rawUrl = document.getElementById('gsUrl')?.value.trim() || '';
  const parsed = parseGoogleSheetLink(rawUrl);
  if (!parsed) {
    showToast('Only docs.google.com/spreadsheets share links are supported.', 'error');
    return;
  }
  const previous = getGsConfig();
  DB.set('gsConfig', {
    ...GS_CONFIG_DEFAULTS,
    ...previous,
    url: parsed.canonicalUrl,
    spreadsheetId: parsed.spreadsheetId,
    gid: parsed.gid,
    csvUrl: parsed.csvUrl,
    tsvUrl: parsed.tsvUrl,
    dirty: previous.url !== parsed.canonicalUrl ? true : !!previous.dirty
  });
  recordGsActivity('linked');
  showToast('Google Sheets link saved. You can now import the sheet or export a sheet-ready CSV.', 'success');
  navigateTo('settings');
}

function clearGsConfig() {
  DB.set('gsConfig', { ...GS_CONFIG_DEFAULTS });
  showToast('Google Sheets link removed.', 'info');
  navigateTo('settings');
}

function syncToSheets() {
  if (currentUser?.role !== 'admin') {
    showToast('Only admins can use the Google Sheets workspace.', 'error');
    return;
  }
  openSheetWorkspace();
}

function autoSyncToSheets(opps) {
  const gs = getGsConfig();
  if (!gs.url) return;
  markSheetDirty();
}

function testSyncAll() {
  syncToSheets();
}

function exportData() {
  const data = {
    opportunities: DB.get('opportunities',[]),
    users: DB.get('users',[]).map(u=>({...u, password:undefined})),
    targets: DB.get('targets',[]),
    approvals: DB.get('approvals',[]),
    exported: new Date().toISOString()
  };
  downloadJSON(data, 'mbi_oppertunities_hub_export_'+Date.now()+'.json');
}

function exportCSV() {
  downloadSheetCsv();
}

function confirmReset() {
  openModal('⚠ Reset All Data', `<div class="alert alert-error"><strong>Warning!</strong> This will delete ALL opportunities, targets, approvals and users (except admin). This cannot be undone.</div><div class="form-group"><label>Type RESET to confirm</label><input id="resetConfirm" placeholder="RESET" /></div>`,
  [{label:'Delete Everything',class:'btn-danger',onclick:'doReset()'},{label:'Cancel',class:'btn-secondary',onclick:'closeModal()'}]);
}
function doReset() {
  if(document.getElementById('resetConfirm')?.value!=='RESET'){showToast('Type RESET to confirm','error');return;}
  ['opportunities','approvals','targets','pendingUsers'].forEach(k=>DB.set(k,[]));
  const users=DB.get('users',[]);
  DB.set('users',users.filter(u=>u.role==='admin'));
  markSheetDirty();
  showToast('Data reset complete.','info');
  closeModal();
  navigateTo('dashboard');
}

// ============================================================
// MODAL HELPERS
// ============================================================
function openModal(title, body, buttons=[], size='') {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = body;
  const footer = document.getElementById('modalFooter');
  footer.innerHTML = buttons.map(b=>`<button class="btn ${b.class}" onclick="${b.onclick}">${b.label}</button>`).join('');
  const box = document.getElementById('modalBox');
  box.className = 'modal '+(size||'');
  document.getElementById('modalOverlay').classList.add('open');
}
function closeModal() { document.getElementById('modalOverlay').classList.remove('open'); }
document.getElementById('modalOverlay').addEventListener('click', e=>{ if(e.target.id==='modalOverlay') closeModal(); });

// ============================================================
// PAGE EVENT BINDINGS
// ============================================================
function attachPageEvents(page) {
  if (page==='opportunities') {
    const topAct = document.getElementById('topbarActions');
    if (topAct) {
      topAct.innerHTML = `
        ${currentUser.role==='admin'?`<button class="sync-btn" onclick="syncToSheets()" id="syncBtn">Google Sheets</button>`:''}
        ${currentUser.role!=='executive'?`<button class="btn btn-primary btn-sm" onclick="openAddOpportunity()">+ Add Opportunity</button>`:''}
      `;
    }
  }
}

// ============================================================
// UTILITY FUNCTIONS
// ============================================================
function renderDashboard() {
  const opps = getVisibleOpportunities();
  const owners = getUniqueValues(opps, o => getOpportunityOwnerName(o));
  const districts = getUniqueValues(opps, o => o.district);
  const techs = getUniqueValues(opps, o => o.technology);
  const activeTarget = DB.get('targets',[]).filter(t=>t.assignedTo===currentUser.id).find(t=>t.status==='active');
  return `
  <div class="insight-card mb-24">
    <h4>Smart Opportunity Analytics</h4>
    <p>Track each row by the person name in the owner/source field, then review pipeline, proposal sent value, PO received value, and WIP using multiple filters.</p>
  </div>
  <div class="filter-grid">
    <div class="search-wrap">
      <span class="search-icon">🔍</span>
      <input class="search-input" id="dashSearch" placeholder="Search owner, MSME, technology, status..." oninput="filterDashboard()" />
    </div>
    <select class="filter-select" id="dashOwner" onchange="filterDashboard()"><option value="">All Owners</option>${owners.map(o=>`<option value="${o}">${o}</option>`).join('')}</select>
    <select class="filter-select" id="dashDistrict" onchange="filterDashboard()"><option value="">All Districts</option>${districts.map(d=>`<option value="${d}">${d}</option>`).join('')}</select>
    <select class="filter-select" id="dashProposal" onchange="filterDashboard()"><option value="">All Proposal Status</option>${getUniqueValues(opps, o=>o.proposal_status).map(s=>`<option value="${s}">${s}</option>`).join('')}</select>
    <select class="filter-select" id="dashPO" onchange="filterDashboard()"><option value="">All PO Status</option>${getUniqueValues(opps, o=>o.po_status).map(s=>`<option value="${s}">${s}</option>`).join('')}</select>
    <select class="filter-select" id="dashTech" onchange="filterDashboard()"><option value="">All Technologies</option>${techs.map(t=>`<option value="${t}">${t}</option>`).join('')}</select>
  </div>
  <div class="dashboard-toolbar">
    <button class="btn btn-secondary btn-sm" onclick="clearDashboardFilters()">Clear Filters</button>
    <span class="text-sm text-muted">Totals and people metrics update from the selected rows only.</span>
  </div>
  <div id="dashboardContent">${renderDashboardContent(opps, activeTarget)}</div>`;
}

function renderDashboardContent(opps, activeTarget) {
  const totalVal = opps.reduce((s,o)=>s+(o.proposal_amount||0),0);
  const poReceived = opps.filter(o=>o.po_status==='PO Received').length;
  const pending = opps.filter(o=>o.po_status==='PO to be received').length;
  const wip = opps.filter(o=>o.completion_status==='WIP').length;
  const rejected = opps.filter(o=>o.po_status==='Proposal Rejected').length;
  const pendApprovals = DB.get('approvals',[]).filter(a=>a.status==='pending' && canApprove(a)).length;
  const ownerRows = buildOwnerPerformance(opps);
  const proposalSentValue = ownerRows.reduce((sum, row) => sum + row.proposalSentValue, 0);
  const poReceivedValue = ownerRows.reduce((sum, row) => sum + row.poReceivedValue, 0);
  const techMap = {};
  const msmeMap = {};
  const distMap = {};
  const statusMap = {};
  opps.forEach(o=>{
    if (o.technology) techMap[o.technology]=(techMap[o.technology]||0)+1;
    msmeMap[o.msme]=(msmeMap[o.msme]||0)+1;
    if (o.district) distMap[o.district]=(distMap[o.district]||0)+1;
    const status = o.po_status || 'Unknown';
    statusMap[status] = (statusMap[status] || 0) + 1;
  });
  const topTech = Object.entries(techMap).sort((a,b)=>b[1]-a[1]).slice(0,5);
  const topMsme = Object.entries(msmeMap).sort((a,b)=>b[1]-a[1]).slice(0,5);
  return `
  <div class="stats-grid">
    <div class="stat-card stat-blue"><div class="stat-icon">◈</div><div class="stat-value">${opps.length}</div><div class="stat-label">Filtered Opportunities</div><div class="stat-sub">Across ${Object.keys(msmeMap).length} MSMEs</div></div>
    <div class="stat-card stat-gold"><div class="stat-icon">₹</div><div class="stat-value">${formatCrore(totalVal)}</div><div class="stat-label">Total Pipeline Value</div><div class="stat-sub">All selected rows</div></div>
    <div class="stat-card stat-orange"><div class="stat-icon">₹</div><div class="stat-value">${formatCrore(proposalSentValue)}</div><div class="stat-label">Proposal Sent Value</div><div class="stat-sub">Rows with proposal sent</div></div>
    <div class="stat-card stat-green"><div class="stat-icon">₹</div><div class="stat-value">${formatCrore(poReceivedValue)}</div><div class="stat-label">PO Received Value</div><div class="stat-sub">Mapped by owner name</div></div>
    <div class="stat-card stat-purple"><div class="stat-icon">⏳</div><div class="stat-value">${pending}</div><div class="stat-label">PO Pending</div><div class="stat-sub">Awaiting purchase order</div></div>
    <div class="stat-card stat-orange"><div class="stat-icon">⚙</div><div class="stat-value">${wip}</div><div class="stat-label">Work in Progress</div><div class="stat-sub">Execution-stage projects</div></div>
    <div class="stat-card stat-red"><div class="stat-icon">✕</div><div class="stat-value">${rejected}</div><div class="stat-label">Rejected / Lost</div><div class="stat-sub">Stopped or rejected rows</div></div>
    ${pendApprovals>0?`<div class="stat-card stat-red"><div class="stat-icon">🔔</div><div class="stat-value">${pendApprovals}</div><div class="stat-label">Pending Approvals</div><div class="stat-sub">Needs your review</div></div>`:''}
  </div>
  ${activeTarget ? `
    <div class="card mb-24" style="border-color:var(--gold);background:linear-gradient(135deg,rgba(245,158,11,0.05),transparent);">
      <div class="flex-between mb-16"><h3 style="color:var(--gold2);">My Active Target - ${activeTarget.period}</h3><span class="pill pill-gold">Active</span></div>
      <div class="grid-4">
        <div><div class="text-xs text-muted" style="text-transform:uppercase;letter-spacing:.8px;margin-bottom:4px;">Opportunities Target</div><div style="font-size:24px;font-weight:800;font-family:'Syne',sans-serif;">${activeTarget.oppTarget||'-'}</div></div>
        <div><div class="text-xs text-muted" style="text-transform:uppercase;letter-spacing:.8px;margin-bottom:4px;">Achieved</div><div style="font-size:24px;font-weight:800;font-family:'Syne',sans-serif;color:var(--green2);">${opps.length}</div></div>
        <div><div class="text-xs text-muted" style="text-transform:uppercase;letter-spacing:.8px;margin-bottom:4px;">Value Target</div><div style="font-size:24px;font-weight:800;font-family:'Syne',sans-serif;">₹${(activeTarget.valueTarget||0).toLocaleString('en-IN')}</div></div>
        <div><div class="text-xs text-muted" style="text-transform:uppercase;letter-spacing:.8px;margin-bottom:4px;">PO Target</div><div style="font-size:24px;font-weight:800;font-family:'Syne',sans-serif;">${activeTarget.poTarget||'-'}</div></div>
      </div>
      <div class="mt-16"><div class="flex-between mb-8"><span class="text-sm text-muted">Opportunity Achievement</span><span class="text-sm mono">${opps.length} / ${activeTarget.oppTarget||0}</span></div><div class="progress-wrap"><div class="progress-bar progress-gold" style="width:${Math.min(100,Math.round((opps.length/(activeTarget.oppTarget||1))*100))}%"></div></div></div>
    </div>` : ''}
  <div class="owner-summary">
    ${ownerRows.slice(0,4).map(row=>`<div class="owner-stat-card"><div class="owner-chip"><span class="owner-mini" style="background:${row.color};">${row.avatar}</span><strong>${row.name}</strong></div><div class="value">${formatCrore(row.pipeline)}</div><div class="meta">${row.opps} opportunities • Proposal sent ${formatCrore(row.proposalSentValue)} • PO received ${formatCrore(row.poReceivedValue)}</div></div>`).join('')}
  </div>
  <div class="grid-2 mb-24">
    <div class="card"><div class="section-header"><h3>Pipeline by Status</h3></div>${Object.entries(statusMap).map(([s,c])=>`<div class="chart-bar-row"><div class="chart-bar-label">${s}</div><div class="chart-bar-track"><div class="chart-bar-fill" style="width:${opps.length?Math.round((c/opps.length)*100):0}%;background:${statusColor(s)};"></div></div><div class="chart-bar-val">${c}</div></div>`).join('')}</div>
    <div class="card"><div class="section-header"><h3>Top Technologies</h3></div>${topTech.map(([t,c])=>`<div class="chart-bar-row"><div class="chart-bar-label">${t}</div><div class="chart-bar-track"><div class="chart-bar-fill" style="width:${opps.length?Math.round((c/opps.length)*100):0}%;background:var(--accent);"></div></div><div class="chart-bar-val">${c}</div></div>`).join('')}</div>
  </div>
  <div class="grid-2 mb-24">
    <div class="card"><div class="section-header"><h3>Top MSMEs by Volume</h3></div>${topMsme.map(([m,c])=>`<div class="chart-bar-row"><div class="chart-bar-label">${m}</div><div class="chart-bar-track"><div class="chart-bar-fill" style="width:${opps.length?Math.round((c/opps.length)*100):0}%;background:var(--purple);"></div></div><div class="chart-bar-val">${c}</div></div>`).join('')}</div>
    <div class="card"><div class="section-header"><h3>By District</h3></div>${Object.entries(distMap).map(([d,c])=>`<div class="chart-bar-row"><div class="chart-bar-label">${d}</div><div class="chart-bar-track"><div class="chart-bar-fill" style="width:${opps.length?Math.round((c/opps.length)*100):0}%;background:var(--green);"></div></div><div class="chart-bar-val">${c}</div></div>`).join('')}</div>
  </div>
  <div class="card mb-24">
    <div class="section-header"><h3>Owner Performance</h3><span class="text-sm text-muted">${ownerRows.length} owner(s)</span></div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Owner</th><th>Opps</th><th>Pipeline</th><th>Proposal Sent Value</th><th>PO Received Value</th><th>PO Pending</th><th>WIP</th></tr></thead>
        <tbody>${ownerRows.map(row=>`<tr><td><div class="flex items-center gap-8"><div class="user-avatar" style="width:28px;height:28px;font-size:11px;background:${row.color};">${row.avatar}</div><div><div class="fw-600">${row.name}</div><div class="text-xs text-muted">${row.role||'Row owner'}</div></div></div></td><td class="fw-600">${row.opps}</td><td class="mono text-sm">₹${row.pipeline.toLocaleString('en-IN')}</td><td class="mono text-sm">₹${row.proposalSentValue.toLocaleString('en-IN')}</td><td class="mono text-sm text-green">₹${row.poReceivedValue.toLocaleString('en-IN')}</td><td><span class="pill pill-gold">${row.poPendingCount}</span></td><td><span class="pill pill-blue">${row.wipCount}</span></td></tr>`).join('') || `<tr><td colspan="7" class="text-muted">No data for the selected filters.</td></tr>`}</tbody>
      </table>
    </div>
  </div>
  ${(currentUser.role==='admin'||currentUser.role==='manager') ? `
  <div class="card">
    <div class="section-header"><h3>Team Performance</h3></div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Name</th><th>Role</th><th>Dept</th><th>Opps</th><th>Pipeline Value</th><th>Proposal Sent</th><th>PO Received Value</th><th>WIP</th></tr></thead>
        <tbody>${getVisibleUsers().map(u=>{ const uo = opps.filter(o=>getOpportunityOwnerName(o).toLowerCase()===u.name.toLowerCase() || o.createdBy===u.id); const uVal = uo.reduce((s,o)=>s+(o.proposal_amount||0),0); const uProposal = uo.filter(o=>o.proposal_status==='Proposal Sent').reduce((s,o)=>s+(o.proposal_amount||0),0); const uPO = uo.filter(o=>o.po_status==='PO Received').reduce((s,o)=>s+(o.proposal_amount||0),0); const uWIP = uo.filter(o=>o.completion_status==='WIP').length; return `<tr><td><div class="flex items-center gap-8"><div class="user-avatar" style="width:28px;height:28px;font-size:11px;background:${u.color||'var(--accent3)'};">${u.avatar}</div>${u.name}</div></td><td><span class="pill pill-${u.role==='admin'?'gold':u.role==='manager'?'blue':'green'}">${u.role}</span></td><td>${u.dept}</td><td class="fw-600">${uo.length}</td><td class="mono text-sm">₹${uVal.toLocaleString('en-IN')}</td><td class="mono text-sm">₹${uProposal.toLocaleString('en-IN')}</td><td class="mono text-sm text-green">₹${uPO.toLocaleString('en-IN')}</td><td><span class="pill pill-blue">${uWIP}</span></td></tr>`; }).join('')}</tbody>
      </table>
    </div>
  </div>` : ''}`;
}

function filterDashboard() {
  const opps = getFilteredOpportunities(getVisibleOpportunities(), readFilters({ q:'dashSearch', owner:'dashOwner', district:'dashDistrict', proposal:'dashProposal', po:'dashPO', tech:'dashTech' }));
  const activeTarget = DB.get('targets',[]).filter(t=>t.assignedTo===currentUser.id).find(t=>t.status==='active');
  document.getElementById('dashboardContent').innerHTML = renderDashboardContent(opps, activeTarget);
}

function clearDashboardFilters() {
  ['dashSearch','dashOwner','dashDistrict','dashProposal','dashPO','dashTech'].forEach(id=>{ const el = document.getElementById(id); if (el) el.value=''; });
  filterDashboard();
}

function renderOpportunities() {
  const topAct = document.getElementById('topbarActions');
  if (topAct) topAct.innerHTML = `${currentUser.role==='admin'?`<button class="sync-btn" onclick="syncToSheets()" id="syncBtn">Google Sheets</button>`:''}${currentUser.role!=='executive'?`<button class="btn btn-primary btn-sm" onclick="openAddOpportunity()">+ Add Opportunity</button>`:''}`;
  const opps = getVisibleOpportunities();
  const owners = getUniqueValues(opps, o => getOpportunityOwnerName(o));
  const districts = getUniqueValues(opps, o => o.district);
  const msmes = getUniqueValues(opps, o => o.msme);
  const techs = getUniqueValues(opps, o => o.technology);
  const proposals = getUniqueValues(opps, o => o.proposal_status);
  const pos = getUniqueValues(opps, o => o.po_status);
  const completions = getUniqueValues(opps, o => o.completion_status);
  return `
  <div class="opps-toolbar">
    <div class="search-wrap" style="flex:1;min-width:220px;"><span class="search-icon">🔍</span><input class="search-input" id="oppSearch" placeholder="Search MSME, owner, technology, contact..." oninput="filterOpportunities()" /></div>
    <button class="btn btn-secondary btn-sm" onclick="clearOppFilters()">Clear</button>
  </div>
  <div class="filter-grid">
    <select class="filter-select" id="filterOwner" onchange="filterOpportunities()"><option value="">All Owners</option>${owners.map(o=>`<option value="${o}">${o}</option>`).join('')}</select>
    <select class="filter-select" id="filterDistrict" onchange="filterOpportunities()"><option value="">All Districts</option>${districts.map(d=>`<option value="${d}">${d}</option>`).join('')}</select>
    <select class="filter-select" id="filterProposal" onchange="filterOpportunities()"><option value="">All Proposal Status</option>${proposals.map(s=>`<option value="${s}">${s}</option>`).join('')}</select>
    <select class="filter-select" id="filterPO" onchange="filterOpportunities()"><option value="">All PO Status</option>${pos.map(s=>`<option value="${s}">${s}</option>`).join('')}</select>
    <select class="filter-select" id="filterTech" onchange="filterOpportunities()"><option value="">All Technologies</option>${techs.map(t=>`<option value="${t}">${t}</option>`).join('')}</select>
    <select class="filter-select" id="filterMsme" onchange="filterOpportunities()"><option value="">All MSMEs</option>${msmes.map(m=>`<option value="${m}">${m}</option>`).join('')}</select>
    <select class="filter-select" id="filterCompletion" onchange="filterOpportunities()"><option value="">All Completion Status</option>${completions.map(c=>`<option value="${c}">${c}</option>`).join('')}</select>
  </div>
  <div id="oppTableWrap">${renderOppTable(opps)}</div>`;
}

function renderOppTable(opps) {
  if (!opps.length) return `<div class="empty-state"><div class="empty-icon">◈</div><h4>No opportunities found</h4><p>Try adjusting your filters</p></div>`;
  return `
  <div class="table-wrap">
    <table>
      <thead><tr><th>#</th><th>MSME</th><th>Description</th><th>Technology</th><th>District</th><th>Amount (₹)</th><th>Proposal</th><th>PO Status</th><th>Owner</th><th>Actions</th></tr></thead>
      <tbody>
        ${opps.map(o=>{ const owner = getOpportunityOwnerMeta(o); return `<tr><td class="mono text-sm">${o.opp_no||'-'}</td><td class="fw-600">${o.msme}</td><td class="td-truncate" title="${o.description||''}">${o.description||'-'}</td><td>${o.technology?`<span class="pill pill-purple text-xs">${o.technology}</span>`:'-'}</td><td>${o.district||'-'}</td><td class="mono text-sm">${o.proposal_amount?`₹${o.proposal_amount.toLocaleString('en-IN')}`:'-'}</td><td>${proposalPill(o.proposal_status)}</td><td>${poPill(o.po_status)}</td><td><div class="owner-chip"><span class="owner-mini" style="background:${owner.color};">${owner.avatar}</span><span class="text-sm">${owner.name}</span></div></td><td><div class="flex-gap"><button class="btn btn-secondary btn-xs" onclick="viewOpportunity('${o.id}')">View</button>${canEditOpp(o)?`<button class="btn btn-xs" style="background:rgba(245,158,11,0.15);color:var(--gold2);border:1px solid rgba(245,158,11,0.3);" onclick="editOpportunity('${o.id}')">Edit</button>`:''}</div></td></tr>`; }).join('')}
      </tbody>
    </table>
  </div>
  <div class="flex-between mt-16"><span class="text-sm text-muted">Showing ${opps.length} opportunities</span><span class="text-sm text-muted">Total Pipeline: <strong class="text-accent">₹${opps.reduce((s,o)=>s+(o.proposal_amount||0),0).toLocaleString('en-IN')}</strong></span></div>`;
}

function filterOpportunities() {
  const opps = getFilteredOpportunities(getVisibleOpportunities(), readFilters({ q:'oppSearch', owner:'filterOwner', district:'filterDistrict', proposal:'filterProposal', po:'filterPO', tech:'filterTech', msme:'filterMsme', completion:'filterCompletion' }));
  document.getElementById('oppTableWrap').innerHTML = renderOppTable(opps);
}

function clearOppFilters() {
  ['oppSearch','filterOwner','filterDistrict','filterProposal','filterPO','filterTech','filterMsme','filterCompletion'].forEach(id=>{ const el = document.getElementById(id); if (el) el.value=''; });
  filterOpportunities();
}

function renderOppForm(o) {
  const v = o || {};
  const ownerOptions = getUniqueValues(DB.get('opportunities',[]), item => item.source).concat(getVisibleUsers().map(u=>u.name)).filter((name, idx, arr) => name && arr.indexOf(name) === idx);
  return `
  <datalist id="ownerList">${ownerOptions.map(name=>`<option value="${name}"></option>`).join('')}</datalist>
  <div class="insight-card mb-16"><h4>${o?'Update opportunity':'Add opportunity fast'}</h4><p>Use the owner field for the person responsible. Dashboard and PO/proposal analytics now follow that name directly.</p></div>
  <div class="grid-3">
    <div class="form-group"><label>Opp #</label><input id="fOppNo" type="number" value="${v.opp_no||''}" placeholder="Auto-assign if blank" /></div>
    <div class="form-group"><label>Owner / Source *</label><input id="fSource" list="ownerList" value="${v.source||currentUser.name||''}" placeholder="Person responsible" /></div>
    <div class="form-group"><label>MSME Name *</label><input id="fMsme" value="${v.msme||''}" placeholder="Company name" required /></div>
  </div>
  <div class="form-group"><label>Description *</label><textarea id="fDesc">${v.description||''}</textarea><div class="helper-text">Tip: write one clear line with the business problem or solution.</div></div>
  <div class="grid-3">
    <div class="form-group"><label>Technology</label><input id="fTech" value="${v.technology||''}" placeholder="e.g. AI, ERP, Automation" /></div>
    <div class="form-group"><label>District</label><select id="fDistrict">${['Baddi','Solan','Una','Sirmour','Shimla','Kangra','Mandi','Kullu','Hamirpur','Bilaspur','Chamba','Kinnaur','Lahaul & Spiti'].map(d=>`<option ${v.district===d?'selected':''}>${d}</option>`).join('')}</select></div>
    <div class="form-group"><label>Location</label><input id="fLocation" value="${v.location||''}" placeholder="Town/area" /></div>
  </div>
  <div class="grid-3">
    <div class="form-group"><label>Contact Name</label><input id="fContact" value="${v.contact_name||''}" /></div>
    <div class="form-group"><label>Email</label><input id="fEmail" type="email" value="${v.email||''}" /></div>
    <div class="form-group"><label>Phone</label><input id="fPhone" value="${v.phone||''}" /></div>
  </div>
  <div class="grid-3">
    <div class="form-group"><label>Site Alignment</label><select id="fSiteAlign"><option ${v.site_alignment==='Yes'?'selected':''}>Yes</option><option ${v.site_alignment==='No'?'selected':''}>No</option></select></div>
    <div class="form-group"><label>Estimation Type</label><select id="fEstType"><option ${v.estimation_type==='MBI'?'selected':''}>MBI ( Self Estimation )</option><option ${v.estimation_type==='Supplier'?'selected':''}>Supplier</option></select></div>
    <div class="form-group"><label>Proposal Amount (₹)</label><input id="fAmount" type="number" value="${v.proposal_amount||0}" /></div>
  </div>
  <div class="grid-3">
    <div class="form-group"><label>Proposal Status</label><select id="fProposalStatus">${['Proposal Sent','Proposal Not Sent','Proposal Declined','POC Done','Proposal Rejected'].map(s=>`<option ${v.proposal_status===s?'selected':''}>${s}</option>`).join('')}</select></div>
    <div class="form-group"><label>PO Status</label><select id="fPoStatus">${['PO not received','PO to be received','PO Received','PoC - FoC','Proposal Rejected'].map(s=>`<option ${v.po_status===s?'selected':''}>${s}</option>`).join('')}</select></div>
    <div class="form-group"><label>Final Alignment</label><select id="fFinalAlign">${['Yes','Followups','No','TBD'].map(s=>`<option ${v.final_alignment===s?'selected':''}>${s}</option>`).join('')}</select></div>
  </div>
  <div class="grid-3">
    <div class="form-group"><label>Completion Date</label><input id="fCompDate" value="${v.completion_date||''}" placeholder="e.g. 30/Apr/26" /></div>
    <div class="form-group"><label>Completion Status</label><select id="fCompStatus">${['','WIP','Completed','Delayed','Cancelled'].map(s=>`<option ${v.completion_status===s?'selected':''}>${s||'Not set'}</option>`).join('')}</select></div>
    <div class="form-group"><label>Payment Status %</label><input id="fPayment" value="${v.payment_status||''}" placeholder="e.g. 50%, TBD" /></div>
  </div>
  <div class="form-group"><label>Supplier Name</label><input id="fSupplier" value="${v.supplier_name||''}" /></div>`;
}

function getFormData() {
  return {
    opp_no: parseInt(document.getElementById('fOppNo')?.value)||null,
    source: document.getElementById('fSource')?.value.trim()||currentUser.name||'',
    msme: document.getElementById('fMsme')?.value.trim()||'',
    description: document.getElementById('fDesc')?.value.trim()||'',
    technology: document.getElementById('fTech')?.value.trim()||'',
    district: document.getElementById('fDistrict')?.value||'',
    location: document.getElementById('fLocation')?.value.trim()||'',
    contact_name: document.getElementById('fContact')?.value.trim()||'',
    email: document.getElementById('fEmail')?.value.trim()||'',
    phone: document.getElementById('fPhone')?.value.trim()||'',
    site_alignment: document.getElementById('fSiteAlign')?.value||'Yes',
    estimation_type: document.getElementById('fEstType')?.value||'MBI',
    proposal_amount: parseFloat(document.getElementById('fAmount')?.value)||0,
    proposal_status: document.getElementById('fProposalStatus')?.value||'Proposal Not Sent',
    po_status: document.getElementById('fPoStatus')?.value||'PO not received',
    final_alignment: document.getElementById('fFinalAlign')?.value||'',
    completion_date: document.getElementById('fCompDate')?.value.trim()||'',
    completion_status: document.getElementById('fCompStatus')?.value||'',
    payment_status: document.getElementById('fPayment')?.value.trim()||'',
    supplier_name: document.getElementById('fSupplier')?.value.trim()||'',
  };
}

function renderSettings() {
  const gs = getGsConfig();
  const activeTheme = DB.get('theme', 'midnight');
  const alertTone = getGsAlertTone(gs);
  const alertMessage = !gs.url
    ? 'Paste the exact Google Sheets share link you want this CRM to work with. Only docs.google.com/spreadsheets links are accepted.'
    : (gs.dirty
      ? 'Local CRM changes are ready. Export a CSV, copy the grid, or open the linked sheet to update it.'
      : 'The Google Sheets link is active. You can import the latest sheet rows or open the linked sheet directly.');
  return `
  <div style="max-width:920px;">
    <div class="gs-config">
      <div class="flex-between mb-16">
        <div>
          <h3>Google Sheets Workspace</h3>
          <div class="helper-text">Link-only integration for Google Sheets share URLs.</div>
        </div>
        <div class="gs-status"><div class="gs-dot ${gs.url?'connected':'disconnected'}"></div><span class="text-sm">${escapeHtml(getGsStatusText(gs))}</span></div>
      </div>
      <div class="alert ${alertTone} mb-16"><div>${escapeHtml(alertMessage)}</div></div>
      <div class="form-group">
        <label>Google Sheet Share Link</label>
        <input id="gsUrl" value="${escapeHtml(gs.url||'')}" placeholder="https://docs.google.com/spreadsheets/d/..." />
        <div class="helper-text">Paste the browser link for the exact tab you want to use. The tab is detected from the link's gid value.</div>
      </div>
      ${renderGsMetaCards(gs)}
      <div class="text-sm text-muted">Template columns used by this product</div>
      ${renderGsColumnsPreview()}
      <div class="gs-actions">
        <button class="btn btn-primary" onclick="saveGsConfig()">Save Link</button>
        ${gs.url?`<button class="btn btn-success" onclick="downloadSheetCsv()">Download Sheet-ready CSV</button>`:''}
        ${gs.url?`<button class="btn btn-secondary" onclick="copySheetTsv()">Copy Paste-ready Data</button>`:''}
        ${gs.url?`<button class="btn btn-secondary" onclick="importFromGoogleSheet()">Import from Linked Sheet</button>`:''}
        ${gs.url?`<a href="${escapeHtml(gs.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">Open Sheet</a>`:''}
        ${gs.url?`<button class="btn btn-secondary" onclick="clearGsConfig()">Remove Link</button>`:''}
      </div>
    </div>
    <div class="card mb-24">
      <div class="section-header"><h3>Theme Studio</h3><span class="text-sm text-muted">10 responsive themes</span></div>
      <p class="text-sm text-muted">Choose the look that feels best for your team. The theme is saved locally on this device.</p>
      <div class="theme-grid">${Object.entries(THEMES).map(([id, theme])=>`<button class="theme-btn ${activeTheme===id?'active':''}" onclick="setTheme('${id}')"><div class="theme-swatches"><span style="background:${theme.bg2}"></span><span style="background:${theme.accent}"></span><span style="background:${theme.green}"></span><span style="background:${theme.gold}"></span></div><div class="fw-600">${theme.label}</div><div class="helper-text">${id===activeTheme?'Active theme':'Apply theme'}</div></button>`).join('')}</div>
    </div>
    <div class="card mb-24">
      <h3 class="mb-16">Role Permissions Matrix</h3>
      <div class="table-wrap"><table><thead><tr><th>Permission</th><th>Admin</th><th>Manager</th><th>Executive</th></tr></thead><tbody>${[['View All Opportunities','✔','Only team','Only own'],['Add Opportunity','✔ Direct','✔ Direct','Submit for approval'],['Edit Opportunity','✔','✔ team','Only own'],['Approve/Reject Submissions','✔','From team','✗'],['View All Dashboards','✔','Team only','Self only'],['Assign Targets','✔','To executives','✗'],['Receive Targets','✗','From admin','From manager'],['Manage Users','✔','✗','✗'],['Configure Google Sheets','✔','✗','✗'],['Use Google Sheets Workspace','✔','✗','✗']].map(([p,a,m,e])=>`<tr><td class="fw-600">${p}</td><td class="text-green">${a}</td><td class="text-accent">${m}</td><td class="text-muted">${e}</td></tr>`).join('')}</tbody></table></div>
    </div>
    <div class="card">
      <h3 class="mb-16">Data Management</h3>
      <div class="flex-gap flex-wrap"><button class="btn btn-secondary btn-sm" onclick="exportData()">Export All Data (JSON)</button><button class="btn btn-secondary btn-sm" onclick="exportCSV()">Export Opportunities (Sheet-ready CSV)</button><button class="btn btn-danger btn-sm" onclick="confirmReset()">Reset All Data</button></div>
    </div>
  </div>`;
}

function applyTheme(themeId) {
  const theme = THEMES[themeId] || THEMES.midnight;
  Object.entries(theme).forEach(([key, value]) => {
    if (key !== 'label') document.documentElement.style.setProperty(`--${key}`, value);
  });
}

function setTheme(themeId) {
  DB.set('theme', themeId);
  applyTheme(themeId);
  if (currentPage === 'settings') navigateTo('settings');
}

function showToast(msg, type='info') {
  const t = document.createElement('div');
  t.className = `toast toast-${type}`;
  const icons = {success:'✔',error:'✕',info:'ℹ',warning:'⚠'};
  t.innerHTML = `<span>${icons[type]||'ℹ'}</span><span>${msg}</span>`;
  document.getElementById('toastContainer').appendChild(t);
  setTimeout(()=>{t.style.opacity='0';t.style.transform='translateX(100%)';t.style.transition='all 0.3s';setTimeout(()=>t.remove(),300);}, 3500);
}

function proposalPill(s) {
  const map = {'Proposal Sent':'pill-blue','Proposal Declined':'pill-red','Proposal Rejected':'pill-red','Proposal Not Sent':'pill-gray','POC Done':'pill-purple'};
  return `<span class="pill ${map[s]||'pill-gray'}">${s||'-'}</span>`;
}
function poPill(s) {
  const map = {'PO not received':'pill-gray','PO to be received':'pill-gold','PO Received':'pill-green','Proposal Rejected':'pill-red','PoC - FoC':'pill-purple'};
  return `<span class="pill ${map[s]||'pill-gray'}">${s||'-'}</span>`;
}
function statusColor(s) {
  if(s==='PO Received') return 'var(--green)';
  if(s==='PO to be received') return 'var(--gold)';
  if(s==='Proposal Rejected') return 'var(--red)';
  if(s==='PoC - FoC') return 'var(--purple)';
  return 'var(--text3)';
}

function formatCrore(n) {
  if(n>=10000000) return '₹'+(n/10000000).toFixed(2)+'Cr';
  if(n>=100000) return '₹'+(n/100000).toFixed(1)+'L';
  return '₹'+n.toLocaleString('en-IN');
}
function formatLakh(n) {
  if(n>=100000) return (n/100000).toFixed(1)+'L';
  if(n>=1000) return (n/1000).toFixed(0)+'K';
  return n.toString();
}
function fmtDate(d) {
  if(!d) return '-';
  try { return new Date(d).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'}); } catch(e){ return d; }
}
function fmtDateTime(d) {
  if(!d) return '-';
  try {
    return new Date(d).toLocaleString('en-IN', {
      day:'2-digit',
      month:'short',
      year:'numeric',
      hour:'2-digit',
      minute:'2-digit'
    });
  } catch(e) {
    return d;
  }
}
function randomColor() {
  const colors=['#3b82f6','#10b981','#f59e0b','#8b5cf6','#ef4444','#f97316','#06b6d4','#ec4899'];
  return colors[Math.floor(Math.random()*colors.length)];
}
function downloadJSON(data, filename) {
  const blob = new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=filename; a.click();
}

// ============================================================
// BOOT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initDB();
  applyTheme(DB.get('theme', 'midnight'));
  if (checkSession()) {
    launchApp();
  }
  // Enter key login
  document.getElementById('loginPass').addEventListener('keydown', e=>{ if(e.key==='Enter') doLogin(); });
});

