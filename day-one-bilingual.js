const firstDaySupport=[
['n.','乐于助人的同事','同事们提出了一些有用的问题。','work with colleagues 与同事合作；a former colleague 以前的同事','team'],
['n.','明确的职责','她没有背诵整篇自我介绍，而是准备三个清楚的句子，说明职责、当前项目及所需帮助。','play a role 发挥作用；define a role 明确职责','team'],
['n.','日常任务','之后，她复习笔记并发消息确认下一项任务。','complete a task 完成任务；a challenging task 有挑战的任务','study'],
['n.','有用的技能','我们讨论了一项有用的技能。','develop a skill 培养技能；communication skills 沟通技能','study'],
['n.','切实可行的目标','讨论围绕一个切实可行的目标展开。','set a goal 设定目标；achieve a goal 实现目标','analytics'],
['n.','海外客户','了解海外客户很有用。','meet a client 会见客户；client needs 客户需求','contract'],
['n.','安静的办公室','我们讨论了一间安静的办公室。','office hours 办公时间；head office 总部','housing'],
['n./v.','灵活的日程','讨论围绕灵活的日程展开。','a busy schedule 繁忙的日程；on schedule 按计划','study'],
['n./v.','相关经验','了解相关经验很有用。','work experience 工作经验；gain experience 积累经验','law'],
['adj.','自信的发言者','我们讨论了一位自信的发言者。','feel confident 感到自信；confident about 对……有信心','audience'],
['n.','有成就感的职业','讨论围绕一个有成就感的职业展开。','enter a profession 进入某职业；the legal profession 法律行业','law'],
['n.','市场营销部','了解市场营销部很有用。','sales department 销售部；department manager 部门经理','team'],
['n./v.','新的职位','我们讨论了一个新的职位。','apply for a position 申请职位；a senior position 高级职位','contract'],
['n.','沟通能力','讨论围绕沟通能力展开。','the ability to learn 学习能力；improve your ability 提高能力','study'],
['n.','实用知识','了解实用知识很有用。','gain knowledge 获得知识；knowledge of English 英语知识','study'],
['n.','职业资格','我们讨论了一项职业资格。','academic qualifications 学历资格；obtain a qualification 获得资格','contract'],
['n./v.','求职面试','讨论围绕一场求职面试展开。','attend an interview 参加面试；prepare for an interview 准备面试','team'],
['n.','支持员工的雇主','了解支持员工的雇主很有用。','a potential employer 潜在雇主；a former employer 前雇主','contract'],
['n.','新员工','一名新员工加入了国际团队。','employee training 员工培训；a full-time employee 全职员工','team'],
['n.','国际公司','讨论围绕一家国际公司展开。','join a company 加入公司；a small company 小公司','housing'],
['n.','不断发展的企业','了解不断发展的企业很有用。','run a business 经营企业；do business 做生意','money'],
['n./v.','共同项目','她准备三个清楚的句子，说明职责、当前项目及需要的帮助。','manage a project 管理项目；a research project 研究项目','research'],
['n./v.','小团队','一名新员工加入了国际团队。','team member 团队成员；work as a team 团队协作','team'],
['n.','每周例会','她能读懂简单邮件，却觉得开会很困难。','hold a meeting 开会；arrange a meeting 安排会议','team'],
['n.','清楚的自我介绍','她没有背诵整篇介绍，而是准备三个清楚的句子说明工作及所需帮助。','a brief introduction 简短介绍；an introduction to ……入门介绍','audience'],
['n.','职业背景','讨论围绕职业背景展开。','educational background 教育背景；background information 背景信息','study'],
['n.','漫长的职业生涯','了解漫长的职业生涯很有用。','career development 职业发展；a career change 转行','transport'],
['n.','个人长处','我们讨论了一项个人长处。','strengths and weaknesses 优势与不足；physical strength 体力','exercise'],
['n.','清晰的沟通','讨论围绕清晰的沟通展开。','effective communication 有效沟通；communication skills 沟通技能','social'],
['adj./n.','专业发展','了解专业发展很有用。','professional advice 专业建议；a professional attitude 专业的态度','law']
];
const beforeBilingualShow=showAcademy;showAcademy=function(){beforeBilingualShow();if(!academyData||academyMode!=='cards')return;const v=academyData.days[lessonDay].vocabulary[academyWord],data=lessonDay===0?firstDaySupport[academyWord]:null,pic=app.querySelector('.academy-word-image');if(data){v.pos=data[0];const asset=academyMeaningImages?.entries[academyData.days[lessonDay].id+':'+academyWord]||academyImages.assets[data[4]];if(asset&&pic){pic.innerHTML='<img class="academy-card-image" alt="'+esc(asset.alt)+'" src="./'+esc(asset.file)+'"><div class="caption">'+esc(v.word)+' · '+esc(v.meaning)+'</div>';const credit=pic.nextElementSibling;if(credit)credit.textContent=asset.author+' / Unsplash'}const meaning=app.querySelector('.clear-meaning');if(meaning){const p=document.createElement('div');p.className='bilingual-details';p.textContent='词性：'+data[0]+'\n搭配中文：'+data[1]+'\n更多搭配：'+data[3]+'\n例句中文：'+data[2];meaning.prepend(p);tokenise(p)}}else if(pic){const asset=academyMeaningImages?.entries[academyData.days[lessonDay].id+':'+academyWord]||academyImages.days[lessonDay];pic.innerHTML='<img class="academy-card-image" src="./'+esc(asset.file)+'" alt="'+esc(asset.alt)+'"><div class="caption">主题情境图 · 独立词义插图待补充</div>'}};
const logo=document.querySelector('.brand');logo.textContent='Echo';logo.setAttribute('aria-label','Echo 首页');const motto=document.createElement('p');motto.className='echo-motto';motto.textContent='Beneath Echo’s quiet composure lies a formidable intellect and an unyielding resolve to excel.';logo.after(motto);document.title='Echo · 英语研习室';
const contrastCSS=document.createElement('link');contrastCSS.rel='stylesheet';contrastCSS.href='./contrast-fix.css';document.head.append(contrastCSS);
const layoutShow=showAcademy;showAcademy=function(){layoutShow();if(!academyData||academyMode!=='cards')return;const d=academyData.days[lessonDay],v=d.vocabulary[academyWord],data=lessonDay===0?firstDaySupport[academyWord]:null,pic=app.querySelector('.academy-word-image'),actions=$('#coursePrev')?.parentElement;if(pic&&actions){actions.classList.add('card-actions-top');pic.after(actions)}const meaning=app.querySelector('.clear-meaning');if(!meaning)return;meaning.className='structured-meaning';const positions={'n.':'名词','v.':'动词','adj.':'形容词','adv.':'副词'};const pos=(v.pos||'待词典补全').split('/').map(x=>positions[x]||x).join('、');meaning.replaceChildren();const h=document.createElement('h3');h.className='word-meaning-cn';h.textContent=v.meaning;const p=document.createElement('p');p.textContent='词性：'+pos;meaning.append(h,p);const pairs=[{en:v.phrase,zh:data?.[1]||v.phraseZh||'中文释义正在免费补全'}];if(data)for(const entry of data[3].split('；')){const m=entry.match(/^([A-Za-z\s-]+)(.*)$/);if(m)pairs.push({en:m[1].trim(),zh:m[2].trim()})}for(const pair of pairs){const row=document.createElement('div');row.className='phrase-row';const en=document.createElement('span');en.className='en';en.textContent=pair.en;const zh=document.createElement('span');zh.className='zh';zh.textContent=pair.zh;const play=document.createElement('button');play.textContent='朗读短语';play.onclick=()=>speak(pair.en);row.append(en,zh,play);meaning.append(row)}const en=document.createElement('p');en.className='example-en';en.textContent=v.example;const zh=document.createElement('p');zh.className='example-zh';zh.textContent=data?.[2]||v.exampleZh||'中文例句正在免费补全';const play=document.createElement('button');play.className='primary';play.textContent='播放例句';play.onclick=()=>speak(v.example);meaning.append(en,zh,play);tokenise(meaning)};
const beforeHiddenMeaning=showAcademy;showAcademy=function(){beforeHiddenMeaning();if(academyMode!=='cards')return;app.querySelector('.academy-word-image .caption')?.remove();const image=app.querySelector('.academy-word-image img');if(image)image.alt='词汇联想图片';};
const beforeWideInk=showAcademy;showAcademy=function(){beforeWideInk();if(academyMode!=='evening')return;const ink=$('#academyEssayInk');if(!ink)return;const panel=ink.closest('.panel'),split=panel.parentElement,expand=document.createElement('button');expand.textContent='展开手写区';expand.className='ink-expand';ink.querySelector('.tools').append(expand);expand.onclick=()=>{const wide=split.classList.toggle('writing-expanded');expand.textContent=wide?'收起手写区':'展开手写区';if(wide)panel.scrollIntoView({block:'start',behavior:'smooth'})}};
const freeUI=document.createElement('script');freeUI.src='./free-content-ui.js?v=21';document.body.append(freeUI);
if(page==='academy')showAcademy();
