
const split=[
 {day:'Monday',slug:'monday',muscles:['Chest','Biceps'],emoji:'🏋️',focus:'Push strength + arm work'},
 {day:'Tuesday',slug:'tuesday',muscles:['Back','Triceps'],emoji:'🦍',focus:'Back thickness + triceps'},
 {day:'Wednesday',slug:'wednesday',muscles:['Legs','Shoulders'],emoji:'🦵',focus:'Lower body + shoulder strength'},
 {day:'Thursday',slug:'thursday',muscles:['Chest','Biceps'],emoji:'💥',focus:'Second weekly chest + biceps session'},
 {day:'Friday',slug:'friday',muscles:['Back','Triceps'],emoji:'⚡',focus:'Second weekly back + triceps session'},
 {day:'Saturday',slug:'saturday',muscles:['Legs','Shoulders'],emoji:'🔥',focus:'Second weekly legs + shoulders session'}
];
const workouts={
 Chest:[['Barbell Bench Press','3 sets × 6–10 reps','Compound'],['Incline Dumbbell Press','3 sets × 8–12 reps','Compound'],['Machine Chest Fly','2 sets × 12–15 reps','Isolation'],['Push-ups','2 sets ×  AMRAP','Bodyweight']],
 Biceps:[['EZ-Bar Curl','3 sets × 8–12 reps','Isolation'],['Incline Dumbbell Curl','2 sets × 10–12 reps','Isolation'],['Hammer Curl','2 sets × 10–15 reps','Isolation']],
 Back:[['Lat Pulldown','3 sets × 8–12 reps','Compound'],['Chest-Supported Row','3 sets × 8–12 reps','Compound'],['Seated Cable Row','2 sets × 10–12 reps','Compound'],['Straight-Arm Pulldown','2 sets × 12–15 reps','Isolation']],
 Triceps:[['Cable Triceps Pushdown','3 sets × 10–15 reps','Isolation'],['Overhead Cable Extension','2 sets × 10–15 reps','Isolation'],['Close-Grip Push-up','2 sets ×  AMRAP','Bodyweight']],
 Legs:[['Squat or Hack Squat','3 sets × 6–10 reps','Compound'],['Romanian Deadlift','3 sets × 8–12 reps','Compound'],['Leg Press','2 sets × 10–15 reps','Compound'],['Leg Curl','2 sets × 10–15 reps','Isolation'],['Calf Raise','3 sets × 12–20 reps','Isolation']],
 Shoulders:[['Seated Dumbbell Shoulder Press','3 sets × 8–12 reps','Compound'],['Dumbbell Lateral Raise','3 sets × 12–20 reps','Isolation'],['Reverse Pec Deck','2 sets × 12–15 reps','Isolation']]
};
const allExercises=Object.entries(workouts).flatMap(([muscle,items])=>items.map(([name,sets,type])=>({name,sets,type,muscle})));
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];

function mascot(){return `<div class="mascot" aria-label="Sujal cartoon fitness coach"><svg viewBox="0 0 260 360" role="img" aria-label="Stylized cartoon bodybuilder mascot"><defs><linearGradient id="skin" x2="1" y2="1"><stop stop-color="#ffd29a"/><stop offset="1" stop-color="#b87543"/></linearGradient><linearGradient id="shirt" x2="0" y2="1"><stop stop-color="#d7ff62"/><stop offset="1" stop-color="#8fc51c"/></linearGradient></defs><ellipse cx="130" cy="345" rx="94" ry="12" fill="#000" opacity=".35"/><path d="M90 95 Q130 66 170 95 L184 145 172 216 88 216 76 145Z" fill="#202820"/><path d="M102 205 L158 205 171 337 137 337 128 255 117 337 82 337Z" fill="#242a25"/><path d="M84 111 Q47 94 38 132 L22 202 Q20 220 38 224 Q53 228 60 208 L88 159Z" fill="url(#skin)"/><path d="M176 111 Q213 94 222 132 L238 202 Q240 220 222 224 Q207 228 200 208 L172 159Z" fill="url(#skin)"/><path d="M76 117 Q66 91 89 91 L111 104 130 119 149 104 171 91 Q194 91 184 117 L171 173 Q130 194 89 173Z" fill="url(#shirt)"/><path d="M88 116 Q130 138 172 116 L164 173 Q130 193 96 173Z" fill="#9bd719"/><path d="M103 80 L157 80 162 111 Q130 132 98 111Z" fill="url(#skin)"/><ellipse cx="130" cy="55" rx="43" ry="49" fill="url(#skin)"/><path d="M88 49 Q83 5 130 8 Q178 4 174 51 Q159 27 137 30 Q111 31 88 49Z" fill="#28211b"/><path d="M104 58 Q113 53 121 58 M140 58 Q149 53 157 58" stroke="#33251e" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M116 78 Q130 88 145 77" stroke="#713d2d" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M98 43 Q110 35 120 42 M140 42 Q151 35 162 43" stroke="#34251d" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M80 135 Q60 133 55 157 L48 188 Q69 194 82 174Z M180 135 Q200 133 205 157 L212 188 Q191 194 178 174Z" fill="url(#skin)"/><path d="M22 198 Q10 211 25 224 L44 229 Q57 218 49 204Z M238 198 Q250 211 235 224 L216 229 Q203 218 211 204Z" fill="url(#skin)"/><path d="M81 336 L117 336 114 350 68 350 Q65 341 81 336Z M137 336 L171 336 192 350 143 350Z" fill="#151a16"/><path d="M109 141 Q130 151 151 141" stroke="#426016" stroke-width="3" fill="none"/><text x="130" y="166" font-size="15" text-anchor="middle" font-weight="900" fill="#17200d">GK</text></svg></div>`}

function coachCard(){return `<aside class="coach-card">${mascot()}<div class="coach-copy"><div class="coach-tag">YOUR GYMKER GUIDE</div><h2>SUJAL<span style="color:var(--lime)">.</span></h2><p>“Show up, focus on form, and get a little stronger every session.”</p><span class="pill">COACH MODE: ON</span></div></aside>`}

function header(active){return `<header class="topbar"><div class="shell nav"><a class="brand" href="index.html">GYMKER<span>.</span></a><nav class="navlinks" id="navlinks"><a class="${active==='home'?'active':''}" href="index.html">HOME</a><a class="${active==='workouts'?'active':''}" href="workouts.html">6-DAY SPLIT</a><a class="${active==='exercises'?'active':''}" href="exercises.html">EXERCISES</a><a class="${active==='progress'?'active':''}" href="progress.html">MY PROGRESS</a></nav><span class="pill">BETA / TEST BUILD</span><button class="menu-btn" id="menuBtn" aria-label="Open navigation">☰</button></div></header>`}

function footer(){return `<footer class="footer"><div class="shell footer-row"><span>© 2026 GYMKER. TRAIN WITH INTENT.</span><span>Guided by Sujal · Testing version</span></div></footer>`}

function coachStrip(message='Pick your workout, control every rep, and keep your technique clean.'){return `<div class="coach-strip"><div class="coach-mini">💪</div><div><strong>Sujal says</strong><p>${message}</p></div></div>`}

function layout(active,content){document.body.innerHTML=header(active)+`<main class="shell page">${content}</main>`+footer();$('#menuBtn')?.addEventListener('click',()=>$('#navlinks').classList.toggle('open'));}

function home(){
 const done=JSON.parse(localStorage.getItem('gymkerDone')||'[]');
 const total=split.reduce((n,d)=>n+d.muscles.reduce((x,m)=>x+workouts[m].length,0),0);
 const percent=Math.round(done.length/total*100);
 layout('home',`${`<section class="hero"><div class="hero-copy"><div class="eyebrow">YOUR TRAINING. YOUR RULES.</div><h1>BUILD STRONG.<br><em>STAY CONSISTENT.</em></h1><p class="lead">A fun, focused training space for your six-day split. Explore exercises, follow your plan, and track every session with Sujal.</p><div class="hero-actions"><a class="btn" href="workouts.html">START TRAINING ↗</a><a class="btn secondary" href="exercises.html">EXPLORE EXERCISES</a></div></div>${coachCard()}</section>`}${coachStrip('Welcome to Gymker! I’ll guide you through the plan. Train with good form, warm up properly, and make every rep count.')}<div class="section-head"><div><div class="eyebrow">YOUR WEEK AT A GLANCE</div><h2>THE 6-DAY TRAINING SPLIT</h2></div><a class="btn small secondary" href="workouts.html">View all days →</a></div><div class="grid">${split.map(d=>`<a class="card day-card" data-emoji="${d.emoji}" href="${d.slug}.html"><div class="day-top"><span class="day-label">${d.day.toUpperCase()}</span><span>↗</span></div><h3>${d.muscles.join(' + ')}</h3><p>${d.focus}</p><div class="tag-row">${d.muscles.map(m=>`<span class="tag">${m}</span>`).join('')}</div></a>`).join('')}<div class="card day-card" data-emoji="🧘"><div class="day-top"><span class="day-label">SUNDAY</span><span>REST</span></div><h3>Recovery Day</h3><p>Rest, recover, hydrate and prepare for next week.</p></div></div><div class="section-head"><div><div class="eyebrow">YOUR ACTIVITY</div><h2>PROGRESS SNAPSHOT</h2></div></div><div class="stat-grid"><div class="stat"><strong>${done.length}</strong><span>Exercises completed</span></div><div class="stat"><strong>${percent}%</strong><span>Plan completion</span></div><div class="stat"><strong>6 DAYS</strong><span>Weekly training split</span></div></div><div class="progress-track"><div class="progress-fill" style="width:${percent}%"></div></div><p class="notice">Testing note: This is a sample training template. Adjust loads, exercise choices and volume to your experience, recovery and available equipment. Stop if you feel pain.</p>`)
}

function workoutPage(day){
 const done=JSON.parse(localStorage.getItem('gymkerDone')||'[]');
 const exercises=day.muscles.flatMap(m=>workouts[m].map((w,i)=>({name:w[0],sets:w[1],type:w[2],muscle:m,id:`${day.slug}-${m}-${i}`})));
 const count=exercises.filter(e=>done.includes(e.id)).length;
 layout('workouts',`<div class="eyebrow">YOUR WEEKLY PROGRAM / ${day.day.toUpperCase()}</div><h1 class="h1">${day.day.toUpperCase()} <em>WORKOUT.</em></h1><p class="lead">${day.focus}. Follow the exercise list and tick each movement when you're done.</p><div class="day-tabs">${split.map(d=>`<a class="${d.slug===day.slug?'active':''}" href="${d.slug}.html">${d.day.slice(0,3).toUpperCase()}</a>`).join('')}<a href="workouts.html">ALL DAYS</a></div>${coachStrip(`Today is ${day.day}: ${day.muscles.join(' and ')}. Warm up first, use a controlled range of motion, and don't rush your reps.`)}<div class="split-layout"><section><div class="section-head"><div><div class="eyebrow">TODAY'S EXERCISES</div><h2>${exercises.length} MOVEMENTS</h2></div><span class="pill">${count}/${exercises.length} DONE</span></div><div class="progress-track"><div class="progress-fill" id="dayProgress" style="width:${count/exercises.length*100}%"></div></div><div class="workout-list">${exercises.map(e=>`<label class="workout-item ${done.includes(e.id)?'done':''}"><input type="checkbox" data-id="${e.id}" ${done.includes(e.id)?'checked':''}><span style="font-size:23px">${e.muscle==='Chest'?'🏋️':e.muscle==='Biceps'?'💪':e.muscle==='Back'?'🦍':e.muscle==='Triceps'?'⚡':e.muscle==='Legs'?'🦵':'🔥'}</span><span style="flex:1"><strong>${e.name}</strong><small>${e.muscle} · ${e.sets} · ${e.type}</small></span></label>`).join('')}</div><p class="notice">AMRAP means as many quality reps as you can perform while maintaining good form. Choose a load that lets you finish with control.</p></section><aside class="card side-card"><div class="eyebrow">SUJAL'S CHECKLIST</div><h3>TRAIN SMART.</h3><p>• Do 5–10 minutes of general warm-up.<br>• Use lighter warm-up sets before heavy lifts.<br>• Rest around 2–3 minutes on demanding compound lifts and 1–2 minutes on isolation work.<br>• Keep reps controlled; stop if form breaks.</p><button class="btn secondary" id="resetDay">Reset this day</button></aside></div>`);
 $$('input[data-id]').forEach(input=>input.addEventListener('change',()=>{
  let arr=JSON.parse(localStorage.getItem('gymkerDone')||'[]');
  arr=input.checked?[...new Set([...arr,input.dataset.id])]:arr.filter(x=>x!==input.dataset.id);
  localStorage.setItem('gymkerDone',JSON.stringify(arr));
  input.closest('.workout-item').classList.toggle('done',input.checked);
  const n=$$('input[data-id]:checked').length;
  $('#dayProgress').style.width=(n/exercises.length*100)+'%';
 }));
 $('#resetDay').addEventListener('click',()=>{
  let arr=JSON.parse(localStorage.getItem('gymkerDone')||'[]').filter(x=>!x.startsWith(day.slug+'-'));
  localStorage.setItem('gymkerDone',JSON.stringify(arr));
  workoutPage(day);
 });
}

function exercisesPage(){
 layout('exercises',`<div class="eyebrow">MOVE BETTER / GET STRONGER</div><h1 class="h1">EXERCISE <em>LIBRARY.</em></h1><p class="lead">Explore the main movements in your Gymker training split. Filter by muscle group and learn the target, sets and rep range.</p>${coachStrip('Choose a muscle group below. Start with a weight you can control and focus on technique before adding load.')}<div class="filters" id="filters">${['All','Chest','Back','Biceps','Triceps','Legs','Shoulders'].map((m,i)=>`<button class="filter ${i===0?'active':''}" data-muscle="${m}">${m}</button>`).join('')}</div><div class="exercise-grid" id="exerciseGrid">${exerciseCards(allExercises)}</div><p class="notice">Exercise cards currently use emoji-style placeholders for visuals. Demonstration videos and anatomy illustrations can be added in a later version using original or properly licensed media.</p>`);
 $$('.filter').forEach(b=>b.addEventListener('click',()=>{
  $$('.filter').forEach(x=>x.classList.remove('active'));
  b.classList.add('active');
  const muscle=b.dataset.muscle;
  $('#exerciseGrid').innerHTML=exerciseCards(muscle==='All'?allExercises:allExercises.filter(e=>e.muscle===muscle));
 }));
}

function exerciseCards(items){
 return items.map(e=>`<article class="card exercise-card"><div class="exercise-visual">${e.muscle==='Chest'?'🏋️':e.muscle==='Back'?'🦍':e.muscle==='Biceps'?'💪':e.muscle==='Triceps'?'⚡':e.muscle==='Legs'?'🦵':'🔥'}</div><div class="eyebrow">${e.muscle.toUpperCase()}</div><h3>${e.name}</h3><p>Keep your core braced and use a controlled range of motion. Avoid swinging or bouncing.</p><div class="exercise-meta"><span>${e.sets}</span><span>${e.type}</span></div></article>`).join('')||'<div class="empty">No exercises found for this muscle.</div>'
}

function progressPage(){
 const done=JSON.parse(localStorage.getItem('gymkerDone')||'[]');
 const total=split.reduce((n,d)=>n+d.muscles.reduce((x,m)=>x+workouts[m].length,0),0);
 const pct=Math.round(done.length/total*100);
 layout('progress',`<div class="eyebrow">CONSISTENCY BUILDS RESULTS</div><h1 class="h1">YOUR <em>PROGRESS.</em></h1><p class="lead">Your checkmarks are saved in this browser on this device using local storage.</p>${coachStrip('Progress is more than lifting heavier. Show up consistently, recover well, and keep your technique solid.')}<div class="stat-grid"><div class="stat"><strong>${done.length}</strong><span>Completed exercises</span></div><div class="stat"><strong>${total-done.length}</strong><span>Exercises remaining</span></div><div class="stat"><strong>${pct}%</strong><span>Overall completion</span></div></div><div class="section-head"><div><div class="eyebrow">WEEKLY PLAN</div><h2>COMPLETION OVERVIEW</h2></div></div><div class="card">${split.map(d=>{const ids=d.muscles.flatMap(m=>workouts[m].map((w,i)=>`${d.slug}-${m}-${i}`));const n=ids.filter(id=>done.includes(id)).length;return `<div style="margin:13px 0"><div style="display:flex;justify-content:space-between;font-size:12px"><strong>${d.day}</strong><span style="color:var(--muted)">${n}/${ids.length} exercises</span></div><div class="progress-track"><div class="progress-fill" style="width:${n/ids.length*100}%"></div></div></div>`}).join('')}</div><div class="hero-actions"><button class="btn secondary" id="clearProgress">Clear all progress</button><a class="btn" href="workouts.html">Back to training ↗</a></div><p class="notice">This is a basic testing tracker, not a cloud account. Clearing browser data or switching devices may remove your saved checkmarks.</p>`);
 $('#clearProgress').addEventListener('click',()=>{
  if(confirm('Clear all Gymker exercise checkmarks from this browser?')){
   localStorage.removeItem('gymkerDone');
   progressPage();
  }
 });
}

const day=split.find(d=>location.pathname.endsWith(d.slug+'.html'));
if(day)workoutPage(day);
else if(location.pathname.endsWith('workouts.html')){
 layout('workouts',`<div class="eyebrow">MONDAY TO SATURDAY</div><h1 class="h1">THE <em>6-DAY SPLIT.</em></h1><p class="lead">Each muscle group is trained twice per week in this sample split. Select a day to open its workout page.</p>${coachStrip('Six training days, three repeating sessions. Make recovery, sleep and nutrition part of the plan too.')}<div class="grid">${split.map(d=>`<a class="card day-card" data-emoji="${d.emoji}" href="${d.slug}.html"><div class="day-top"><span class="day-label">${d.day.toUpperCase()}</span><span>↗</span></div><h3>${d.muscles.join(' + ')}</h3><p>${d.focus}</p><div class="tag-row">${d.muscles.map(m=>`<span class="tag">${m}</span>`).join('')}</div></a>`).join('')}<div class="card day-card" data-emoji="🧘"><div class="day-top"><span class="day-label">SUNDAY</span><span>REST</span></div><h3>Recovery</h3><p>Rest and get ready for the next week.</p></div></div>`);
}
else if(location.pathname.endsWith('exercises.html'))exercisesPage();
else if(location.pathname.endsWith('progress.html'))progressPage();
else home();
