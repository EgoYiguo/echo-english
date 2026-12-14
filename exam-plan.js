// March 2027 IELTS Academic plan. The site lessons are original graded practice;
// external links lead to the named publishers' own exercises and IELTS sample tasks.
const examSources={
 sample:'https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test',
 listeningSample:'https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic/listening',
 cambridge20:'https://shop.cambridge.org/english/product/2700250101',
 cambridge19:'https://shop.cambridge.org/english/family/2100113118',
 cambridgeOne:'https://www.cambridgeone.org/',
 scoring:'https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail',
 reading:'https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-reading',
 writing:'https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-writing',
 speaking:'https://ielts.org/take-a-test/test-types/ielts-academic-test'
};
const examPhases=[
 {name:'第 1 周 · 摸底与基础',level:'A1',minutes:[55,40,100],speaking:'连续表达 60 秒',extra:'先做站内听读全部题目，再各选一篇 A1 官方基础听力和阅读；记录题目依据。'},
 {name:'第 2 周 · 增加题量',level:'A2',minutes:[60,40,105],speaking:'连续表达 90 秒',extra:'先做站内听读全部题目，再各选一篇 A2 官方基础听力和阅读；逐题核对。'},
 {name:'第 3 周 · 接入考试任务',level:'B1',minutes:[65,45,105],speaking:'准备 1 分钟，连续表达 2 分钟',extra:'完成站内题目、B1 听读各一篇，并做一组Academic 官方阅读或听力样题。'},
 {name:'第 4 周 · 限时与整合',level:'B1',minutes:[65,45,110],speaking:'准备 1 分钟，连续表达 2 分钟并回答追问',extra:'完成站内题目、B1 听读各一篇，并限时做一组Academic 官方样题。'}
];
const examCheckpoints={
 1:'四项摸底：记录官方样题听读原始正确数、一次口语录音和一篇写作；不据短题估分。',
 7:'第一周测评：一组官方听力样题及口语 Part 1；对照答案记录错因。',
 14:'第二周测评：Academic 阅读样题和 Task 1 图表样题；记录用时与漏答。',
 21:'第三周测评：口语 Part 2/3 与 Task 2 议论文样题；按官方评分维度自查。',
 15:'听力转阶段复盘：完成第 15 段新视频并汇总前半月错因。',
 29:'完整听力阶段测评：按正式流程完成 Cambridge Listening 一套，记录原始正确数和错因。',
 30:'月末输出测评：Academic Task 1 图表、Task 2 议论文和口语三部分；保存原稿与录音，列出下月弱项。'
};
function examPhase(day){return examPhases[Math.min(3,Math.floor((day-1)/7))]}
function examCambridgeSet(day){const offset=day-16,volume=20-Math.floor(offset/4),test=offset%4+1;return {volume,test,label:'Cambridge IELTS '+volume+' · Listening Test '+test}}
function examMorningInstruction(day){if(day>=16){const set=examCambridgeSet(day);return '完成一套完整听力训练（约 30 分钟、4 部分、40 题，音频只播放一次）：'+set.label+'。先在 Cambridge One/正版配套音频中作答，再回 Echo 记录分数和错因；原题、音频和答案由 Cambridge 授权入口提供，本站不复制。纸笔考试流程另留 10 分钟誊写。'}return ({1:'先做一段学术主题真人对谈听力，概括主旨；再用 IELTS 官方听力样题与Academic 阅读样题摸底，记录原始答案和用时。',7:'完成当日新学术视频听力和基础阅读；用一组 IELTS 官方听力样题替代基础听力练习。',14:'完成当日新视频听力和基础听力；用Academic官方阅读样题替代基础阅读练习。',15:'完成第 15 段新视频；复盘前 15 天的听力错误，标出最常漏听的三类信息。'})[day]||examPhase(day).extra+' 完成一段全新 5–8 分钟真人学术主题对谈视频：先听主旨，再做 IELTS 风格细节题。'}
function examLink(label,url){return '<a href="'+url+'" target="_blank" rel="noopener">'+label+'</a>'}
function examResourceLinks(day){const p=examPhase(day),root='https://learnenglish.britishcouncil.org/free-resources/';if(day>=16){const set=examCambridgeSet(day);const product=set.volume===20?examSources.cambridge20:set.volume===19?examSources.cambridge19:examSources.cambridgeOne;const label=set.volume>=19?'Cambridge IELTS '+set.volume+' Academic 官方书籍/数字资源':`Cambridge IELTS ${set.volume} 授权配套资源`;return examLink(set.label+' · Cambridge One',examSources.cambridgeOne)+' · '+examLink(label,product)+' · '+examLink('免费 IELTS 官方听力样题',examSources.listeningSample)}return examLink(p.level+' 听力 · British Council',root+'listening/'+p.level.toLowerCase())+' · '+examLink(p.level+' 阅读 · British Council',root+'reading/'+p.level.toLowerCase())+' · '+examLink('IELTS Academic 官方样题',examSources.sample)}
function examDailyChecks(day){const list=[
 ['site','站内听读：隐藏原文作答、完成全部理解与填空、核对证据'],
 ['listening',day>=16?examCambridgeSet(day).label+'：完整 40 题，记录原始分 / 40 和错因':[1,7,15].includes(day)?'学术主题真人视频听力：5–8 分钟，先概括大意，再完成 IELTS 风格细节题':'IELTS 官方听力样题：记录原始答案和用时'],
 ['reading',[1,14,29].includes(day)?'IELTS Academic 阅读样题：记录原始答案和用时':'British Council 分级阅读：完成一篇及其自带题目'],
 ['words','30 张词卡逐张回忆，并完成 30 词默写；不会的填 0'],
 ['grammar','完成 6 道语法题和独立造句'],
 ['review','复习到期错题与旧词，记录仍不会的项目'],
 ['speaking',[1,7,21,30].includes(day)?'按 IELTS 官方口语样题录音两遍，回听并改正 3 处':'独立口语录音两遍，回听并改正 3 处'],
 ['writing',[1,14,21,30].includes(day)?'按 IELTS Academic 官方写作样题完成并保存修改稿':'完成本日写作并提交修改稿']
 ];if(day>=16)list.push(['reviewListening','对照正版答案复核 40 题，分类统计拼写、同义替换、干扰项与定位错误']);if(day===15)list.push(['videoPhaseReview','汇总前 15 段视频错词与主旨题表现，为完整试卷训练做准备']);if(examCheckpoints[day])list.push(['checkpoint','复盘本日阶段测评，记录错因和下一步训练重点']);return list}
const beforeExamShow=showAcademy;
showAcademy=function(){beforeExamShow();if(!academyData)return;const d=academyData.days[lessonDay],p=examPhase(d.id),bar=app.querySelector('.academy-daybar .sub');if(bar)bar.textContent=p.name+' · 今日约 '+p.minutes.reduce((a,b)=>a+b,0)+' 分钟 · 30 词回忆与默写 · 站内阅读 '+d.wordCount+' 词（原创分级材料）'};
const beforeExamOverview=overviewAcademy;
overviewAcademy=function(box,d,state,image){beforeExamOverview(box,d,state,image);const p=examPhase(d.id),intro=box.querySelector('.split>.panel h2'),tasks=box.querySelectorAll('.academy-task-list article'),heading=box.querySelectorAll('.split>.panel h2')[1];if(intro){intro.textContent='今天的必做训练';intro.nextElementSibling.textContent='目标：2027 年 3 月下旬 IELTS Academic 总分 6.5，四科最低 6.0。本日按三个时段完成站内练习、官方来源补充训练与错因复盘。站内短文和少量小题不能代替正式试卷。'}if(heading)heading.textContent='每日三个训练时段';
 const rows=[['07:30 · '+p.minutes[0]+' 分钟',examMorningInstruction(d.id)],['13:30 · '+p.minutes[1]+' 分钟','30 张词卡逐张回忆并完成 30 词默写；做 6 道语法题、独立造句，复习到期错项。'],['19:30 · '+p.minutes[2]+' 分钟',p.speaking+'，录两遍并回听；完成 '+d.writingTarget+' 词'+d.writingTask+'，修改错句并复盘。']];tasks.forEach((row,i)=>{row.querySelector('strong').textContent=rows[i][0];row.querySelector('p').textContent=rows[i][1]});
 const panel=document.createElement('section');panel.className='panel exam-plan-panel';const checks=examDailyChecks(d.id);state.examChecks??={};const set=d.id>=16?examCambridgeSet(d.id):null;panel.innerHTML='<div class="row"><h2>今日执行清单</h2><span class="academy-status" id="examCheckCount"></span></div><p>逐项完成后勾选。勾选是个人记录，不等于官方评分或能力达标。Day 1–15 每天一段全新近年学术主题真人视频/对谈；Day 16–30 每天一套完整 IELTS 听力（4 部分、40 题），并复核错因。正版 Cambridge 音频与答案在 Cambridge One/随书资源中使用，Echo 只保存你的练习记录。</p>'+(set?'<div class="cambridge-test-card"><strong>今日套题：'+set.label+'</strong><p>计时约 30 分钟；只播放一次。完成后填写原始分和错题分析。</p><p class="exam-source-links">'+examLink('打开 Cambridge One',examSources.cambridgeOne)+' · '+examLink('正版 Cambridge IELTS '+set.volume+' 及授权配套资源说明',set.volume===20?examSources.cambridge20:set.volume===19?examSources.cambridge19:examSources.cambridgeOne)+'</p></div>':'')+checks.map(([key,label])=>'<label class="exam-check"><input type="checkbox" data-exam-check="'+key+'" '+(state.examChecks[key]?'checked':'')+'><span>'+label+'</span></label>').join('')+'<p class="exam-source-links">本日练习依据：'+examResourceLinks(d.id)+'</p>'+(examCheckpoints[d.id]?'<p class="academy-notice"><strong>阶段测评：</strong>'+examCheckpoints[d.id]+'</p>':'')+'<label class="exam-log-label" for="examExternalLog">'+(set?'本套听力结果与错因':'外部练习记录')+'</label><textarea id="examExternalLog" placeholder="'+(set?'正确数 / 40；各部分正确数；错题号与错因；本次最值得复听的一题':'写下练习标题、用时、原始正确数和 1–2 个错因')+'">'+esc(state.externalLog||'')+'</textarea><p><a href="./course-basis.html">查看官方依据与至 3 月的进度安排</a></p>';box.prepend(panel);const update=()=>{panel.querySelector('#examCheckCount').textContent=checks.filter(([key])=>state.examChecks[key]).length+' / '+checks.length+' 项已记录'};panel.querySelectorAll('[data-exam-check]').forEach(input=>input.onchange=()=>{state.examChecks[input.dataset.examCheck]=input.checked;save();update()});panel.querySelector('#examExternalLog').oninput=e=>{state.externalLog=e.target.value;save()};update()};
const beforeExamMorning=morningAcademy;
morningAcademy=function(box,d,state,image){beforeExamMorning(box,d,state,image);const p=examPhase(d.id),panel=document.createElement('section');panel.className='panel exam-plan-panel';panel.innerHTML='<h2>'+(d.id>=16?'完整 IELTS 听力套题 · '+examCambridgeSet(d.id).label:'本日补充听读 · '+p.minutes[0]+' 分钟内完成')+'</h2><p>站内文章为原创分级练习，今日有 '+d.listeningQuestions.length+' 道理解题、'+d.cloze.length+' 道填空题。'+(d.id>=16?'完整 IELTS 听力请用正版套题音频作答；Echo 不托管或复制受版权保护的原题。':'外部练习成绩请记入今日执行清单。')+'</p><p>'+examMorningInstruction(d.id)+'</p><p class="exam-source-links">'+examResourceLinks(d.id)+'</p>'+(examCheckpoints[d.id]?'<p><strong>本日测评：</strong>'+examCheckpoints[d.id]+'</p>':'');box.append(panel)};
const beforeExamEvening=eveningAcademy;
eveningAcademy=function(box,d,state){beforeExamEvening(box,d,state);const p=examPhase(d.id),left=box.querySelector('#academyRecord')?.closest('.panel'),right=box.querySelector('#submitAcademyEssay')?.closest('.panel');if(left){left.querySelector('h2').textContent='Academic 口语训练 · 35 分钟';left.querySelector('.academy-prompt').nextElementSibling.textContent=p.speaking+'。先完整回答，回听后记下 3 个可改进点，再录一次；最后回答追问。'}if(right){const head=right.querySelector('h2');if(head)head.textContent='写作工作室 · 45 分钟';const note=document.createElement('p');note.className='exam-source-links';note.innerHTML='本日学术写作类型：'+esc(d.writingTask)+'。对照 '+examLink('IELTS Academic 写作格式',examSources.writing)+' 核查任务、字数与时间；开放作文仍需人工或可靠服务审阅。';right.querySelector('.academy-prompt')?.before(note)}if([1,7,14,21,30].includes(d.id)){const reminder=document.createElement('p');reminder.className='academy-notice';reminder.innerHTML='<strong>本日官方测评：</strong>'+examCheckpoints[d.id]+' '+examLink('打开 Academic 官方样题',examSources.sample);box.prepend(reminder)}};
const beforeExamHome=home;
home=function(){beforeExamHome();const sessions=app.querySelectorAll('.session');const mins=['55–65 分钟','40–45 分钟','100–110 分钟'];sessions.forEach((s,i)=>{const sub=s.querySelector('.sub');if(sub)sub.textContent=mins[i]+' · '+['站内听读 + 官方来源补充练习 + 错因','30 词回忆默写 + 语法 + 到期复习','口语录音两遍 + 写作修改 + 综合复盘'][i]});const grid=app.querySelector('.grid3');if(grid){const note=document.createElement('section');note.className='panel exam-home-goal';note.innerHTML='<strong>2027 年 3 月下旬 · IELTS Academic</strong><p>目标总分 6.5，听、读、写、说各至少 6.0。首月每天约 3 小时 15 分至 3 小时 40 分；每周做官方样题测评并记录错因。</p><a href="./course-basis.html">查看训练依据与进度安排</a>';grid.after(note)}const progress=app.querySelector('.home-progress-panels');if(progress){const h=progress.querySelector('h2');if(h)h.textContent='站内练习进度';const details=progress.querySelector('details p');if(details)details.textContent='进度仅统计站内 7 项记录：理解、填空、语法、30 词默写、阅读复述、写作和口语笔记。外部来源练习请在当日执行清单勾选并记录结果；提交开放题不表示雅思达标。'}};
const examStyle=document.createElement('link');examStyle.rel='stylesheet';examStyle.href='./exam-plan.css?v=36';document.head.append(examStyle);
if(page==='academy')showAcademy();else if(page==='home')render();
const academicListeningScript=document.createElement('script');academicListeningScript.src='./academic-listening.js?v=2';academicListeningScript.onload=()=>{if(page==='academy'&&academyMode==='morning')showAcademy()};document.body.append(academicListeningScript);








