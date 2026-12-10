import { useEffect, useMemo, useState } from 'react';

const people = [
  ['Thabo Dlamini','thabo.dlamini@peopledesk.co.sz','IT','Software Developer','Active'],
  ['Nomsa Mkhonta','nomsa.mkhonta@peopledesk.co.sz','HR','HR Specialist','On Leave'],
  ['Sizwe Dlamini','sizwe.dlamini@peopledesk.co.sz','Sales','Sales Manager','Active'],
  ['Busisiwe Nkosi','busisiwe.nkosi@peopledesk.co.sz','Finance','Accountant','Active'],
  ['Lindiwe Maseko','lindiwe.maseko@peopledesk.co.sz','IT','Systems Analyst','Active'],
  ['Sipho Dube','sipho.dube@peopledesk.co.sz','HR','HR Officer','Active'],
  ['Zanele Simelane','zanele.simelane@peopledesk.co.sz','Sales','Sales Executive','Active'],
  ['Bongani Mamba','bongani.mamba@peopledesk.co.sz','Finance','Financial Officer','Active'],
  ['Ayanda Ndlovu','ayanda.ndlovu@peopledesk.co.sz','IT','UI Designer','Active'],
  ['Mandla Shongwe','mandla.shongwe@peopledesk.co.sz','HR','Recruitment Officer','Active'],
  ['Thembi Nkambule','thembi.nkambule@peopledesk.co.sz','Sales','Sales Consultant','Active'],
  ['Vusi Mdluli','vusi.mdluli@peopledesk.co.sz','Finance','Bookkeeper','Active'],
  ['Nothando Dlamini','nothando.dlamini@peopledesk.co.sz','IT','Frontend Developer','Active'],
  ['Sibusiso Maseko','sibusiso.maseko@peopledesk.co.sz','HR','HR Assistant','Active'],
  ['Lungile Dube','lungile.dube@peopledesk.co.sz','Sales','Account Manager','Active'],
  ['Musa Nkosi','musa.nkosi@peopledesk.co.sz','Finance','Auditor','Active'],
  ['Palesa Simelane','palesa.simelane@peopledesk.co.sz','IT','Backend Developer','Active'],
  ['Jabulani Mamba','jabulani.mamba@peopledesk.co.sz','HR','Training Officer','Active'],
  ['Sibongile Ndlovu','sibongile.ndlovu@peopledesk.co.sz','Sales','Sales Associate','Active'],
  ['Bheki Shongwe','bheki.shongwe@peopledesk.co.sz','Finance','Accountant','Active'],
  ['Phindile Nkambule','phindile.nkambule@peopledesk.co.sz','IT','QA Tester','Active'],
  ['Thulani Mdluli','thulani.mdluli@peopledesk.co.sz','HR','HR Manager','Active'],
  ['Nelly Maseko','nelly.maseko@peopledesk.co.sz','Sales','Sales Lead','Active'],
  ['Kabelo Dube','kabelo.dube@peopledesk.co.sz','Finance','Finance Manager','On Leave']
].map((p,i)=>({id:i+1,name:p[0],email:p[1],department:p[2],role:p[3],status:p[4],phone:'+268 7'+String(6000000+i).slice(1),joined:'2024-0'+((i%9)+1)+'-12'}));
const departments=['IT','HR','Sales','Finance'];
const blankForm={name:'',email:'',phone:'',department:'IT',role:'',status:'Active',joined:new Date().toISOString().slice(0,10)};
const initials=n=>n.split(' ').map(x=>x[0]).slice(0,2).join('').toUpperCase();
function App(){
 const [employees,setEmployees]=useState(()=>{try{return JSON.parse(localStorage.getItem('peopledesk-employees'))||people}catch{return people}});
 const [query,setQuery]=useState(''),[department,setDepartment]=useState('All Departments'),[status,setStatus]=useState('All Statuses');
 const [modalOpen,setModalOpen]=useState(false),[editingId,setEditingId]=useState(null),[form,setForm]=useState(blankForm),[formError,setFormError]=useState(''),[toast,setToast]=useState('');
 useEffect(()=>localStorage.setItem('peopledesk-employees',JSON.stringify(employees)),[employees]);
 useEffect(()=>{if(!toast)return;const t=setTimeout(()=>setToast(''),2600);return()=>clearTimeout(t)},[toast]);
 const filtered=useMemo(()=>employees.filter(e=>`${e.name} ${e.email} ${e.role}`.toLowerCase().includes(query.toLowerCase())&&(department==='All Departments'||e.department===department)&&(status==='All Statuses'||e.status===status)),[employees,query,department,status]);
 const active=employees.filter(e=>e.status==='Active').length,leave=employees.filter(e=>e.status==='On Leave').length;
 function add(){setEditingId(null);setForm(blankForm);setFormError('');setModalOpen(true)}
 function edit(e){setEditingId(e.id);setForm({...e});setFormError('');setModalOpen(true)}
 function submit(ev){ev.preventDefault();if(!form.name.trim()||!form.email.trim()||!form.role.trim()){setFormError('Please complete the name, email and position fields.');return}if(employees.some(e=>e.email.toLowerCase()===form.email.trim().toLowerCase()&&e.id!==editingId)){setFormError('An employee with this email already exists.');return}setEmployees(old=>editingId?old.map(e=>e.id===editingId?{...form,id:editingId}:e):[{...form,id:Date.now()},...old]);setModalOpen(false);setToast(editingId?'Employee updated successfully.':'Employee added successfully.')}
 function remove(e){if(confirm(`Delete ${e.name}?`)){setEmployees(old=>old.filter(x=>x.id!==e.id));setToast('Employee record deleted.')}}
 function exportCsv(){const rows=[['Name','Email','Phone','Department','Position','Status','Date joined'],...filtered.map(e=>[e.name,e.email,e.phone,e.department,e.role,e.status,e.joined])];const csv=rows.map(r=>r.map(v=>`"${String(v??'').replaceAll('"','""')}"`).join(',')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='peopledesk-employees.csv';a.click();URL.revokeObjectURL(a.href);setToast('CSV exported.')}
 return <div className="app-shell">
  <aside className="sidebar"><div className="brand"><div className="brand-symbol">♟</div><strong>PeopleDesk</strong><span>Manage · Organise · Grow</span></div>
   <nav className="nav-list"><button className="nav-item selected"><b>⌂</b>Dashboard</button><button className="nav-item" onClick={()=>document.getElementById('directory')?.scrollIntoView({behavior:'smooth'})}><b>♙</b>Employees</button><button className="nav-item" onClick={add}><b>♧</b>Add Employee</button><button className="nav-item" onClick={()=>setToast('Reports are coming soon.')}><b>▤</b>Reports</button><button className="nav-item" onClick={()=>setToast('Settings are coming soon.')}><b>⚙</b>Settings</button></nav>
   <div className="sidebar-bottom"><div className="rocket">🚀</div><strong>Building a<br/>Productive Team</strong></div>
  </aside>
  <main className="main-content"><header className="topbar"><div><h1>Employee Management System</h1><p>Welcome back, Mncedisi! Here's what's happening today.</p></div><div className="top-actions"><span>▦　 Dec 10, 2026</span><div className="top-avatar">M</div><span className="chevron">⌄</span></div></header>
   <section className="stats-grid"><Stat title="Total Employees" value={employees.length} icon="♟" tone="blue"/><Stat title="Active Employees" value={active} icon="✓" tone="green"/><Stat title="On Leave" value={leave} icon="✈" tone="orange"/><Stat title="Departments" value={new Set(employees.map(e=>e.department)).size} icon="▦" tone="purple"/></section>
   <section className="analytics-grid"><article className="panel workforce"><div className="panel-title"><h2><span>▥</span> Workforce Overview</h2><div className="legend"><i className="blue-dot"/>Total <i className="green-dot"/>Active <i className="orange-dot"/>On Leave</div></div><WorkforceChart/></article>
    <article className="panel department-panel"><div className="panel-title"><h2><span>◕</span> By Department</h2></div><div className="department-content"><div className="donut"><div><strong>{employees.length}</strong><span>Employees</span></div></div><div className="dept-legend">{departments.map((d,i)=><div key={d}><i className={`dept-dot d${i}`}/><span>{d}</span><b>{employees.filter(e=>e.department===d).length} ({employees.length?Math.round(employees.filter(e=>e.department===d).length/employees.length*100):0}%)</b></div>)}</div></div></article>
   </section>
   <section className="panel directory-panel" id="directory"><div className="directory-head"><h2><span>♟</span> Employee Directory</h2><div className="toolbar"><label className="search"><span>⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search employees..."/></label><select value={department} onChange={e=>setDepartment(e.target.value)}><option>All Departments</option>{departments.map(d=><option key={d}>{d}</option>)}</select><select value={status} onChange={e=>setStatus(e.target.value)}><option>All Statuses</option><option>Active</option><option>On Leave</option><option>Inactive</option></select><button className="export" onClick={exportCsv}>⇩　Export CSV</button></div></div>
    <div className="table-wrap"><table><thead><tr><th>#</th><th>Name</th><th>Email</th><th>Department</th><th>Position</th><th>Status</th><th>Actions</th></tr></thead><tbody>{filtered.map((e,i)=><tr key={e.id}><td>{i+1}</td><td><div className="person"><div className="employee-avatar">{initials(e.name)}</div><strong>{e.name}</strong></div></td><td>{e.email}</td><td><span className={`department-tag tag-${e.department.toLowerCase()}`}>{e.department}</span></td><td>{e.role}</td><td><span className={`status-pill ${e.status.toLowerCase().replace(' ','-')}`}><i/>{e.status}</span></td><td><div className="row-actions"><button onClick={()=>edit(e)} title="Edit">✎</button><button onClick={()=>remove(e)} title="Delete">▤</button></div></td></tr>)}{!filtered.length&&<tr><td colSpan="7" className="empty">No employees found. Try changing your filters.</td></tr>}</tbody></table></div>
    <div className="table-footer"><span>Showing <b>{filtered.length}</b> of <b>{employees.length}</b> employees</span><span>●　Changes saved automatically</span></div>
   </section>
  </main>
  {modalOpen&&<div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setModalOpen(false)}}><section className="modal"><div className="modal-header"><div><h2>{editingId?'Edit Employee':'Add Employee'}</h2><p>Enter the employee details below.</p></div><button className="close-button" onClick={()=>setModalOpen(false)}>×</button></div><form onSubmit={submit}><div className="form-grid"><label>Full name *<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Email address *<input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label><label>Phone number<input value={form.phone||''} onChange={e=>setForm({...form,phone:e.target.value})}/></label><label>Department<select value={form.department} onChange={e=>setForm({...form,department:e.target.value})}>{departments.map(d=><option key={d}>{d}</option>)}</select></label><label>Position *<input value={form.role} onChange={e=>setForm({...form,role:e.target.value})}/></label><label>Status<select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}><option>Active</option><option>On Leave</option><option>Inactive</option></select></label></div>{formError&&<p className="form-error">{formError}</p>}<div className="modal-actions"><button type="button" className="cancel" onClick={()=>setModalOpen(false)}>Cancel</button><button className="export">{editingId?'Save Changes':'Add Employee'}</button></div></form></section></div>}
  {toast&&<div className="toast">✓　{toast}</div>}
 </div>
}
function Stat({title,value,icon,tone}){return <article className={`stat-card ${tone}`}><div className="stat-icon">{icon}</div><div><strong>{value}</strong><span>{title}</span></div><small>↗</small></article>}
function WorkforceChart(){return <svg className="chart" viewBox="0 0 760 225" role="img" aria-label="Workforce overview line chart"><g className="gridlines">{[25,20,15,10,5,0].map((v,i)=><g key={v}><line x1="54" y1={18+i*34} x2="742" y2={18+i*34}/><text x="35" y={23+i*34}>{v}</text></g>)}</g><path d="M54 67 L192 55 L330 48 L468 41 L606 33 L742 22" className="line-total"/><path d="M54 90 L192 81 L330 74 L468 66 L606 57 L742 45" className="line-active"/><path d="M54 190 L192 181 L330 177 L468 191 L606 182 L742 179" className="line-leave"/>{[[54,67],[192,55],[330,48],[468,41],[606,33],[742,22]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="5" className="point-total"/>)}{[[54,90],[192,81],[330,74],[468,66],[606,57],[742,45]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="5" className="point-active"/>)}{[[54,190],[192,181],[330,177],[468,191],[606,182],[742,179]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="5" className="point-leave"/>)}<g className="months">{['Jul','Aug','Sep','Oct','Nov','Dec'].map((m,i)=><text key={m} x={54+i*137.6} y="220" textAnchor="middle">{m}</text>)}</g></svg>}
export default App;
