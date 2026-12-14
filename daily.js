// Original practice expressions, not quotations from official IELTS test papers.
const dailyExpressions=[
['What matters most is how we use it.','最重要的是我们如何使用它。','口语 / 议论文 · 强调核心因素','When it comes to technology, what matters most is how we use it.'],
['There is more to it than meets the eye.','事情比表面看起来更复杂。','口语 · 引入进一步解释','Running an online business is challenging; there is more to it than meets the eye.'],
['It largely depends on the circumstances.','这很大程度上取决于具体情况。','口语 / 议论文 · 避免绝对化','Whether working from home is effective largely depends on the circumstances.'],
['The benefits outweigh the drawbacks.','好处大于弊端。','议论文 · 权衡利弊','In my view, the benefits of public transport outweigh the drawbacks.'],
['It has made a noticeable difference.','它带来了明显的改变。','口语 · 描述影响','Practising English every morning has made a noticeable difference to my confidence.'],
['A good example of this would be…','一个很好的例子是……','口语 · 举例支持观点','A good example of this would be a small shop reaching customers through social media.'],
['I tend to look at it from a different angle.','我倾向于从另一个角度看这件事。','口语 · 温和表达不同看法','I tend to look at it from a different angle: time matters as much as money.'],
['There is a growing demand for…','人们对……的需求日益增长。','议论文 / 工作 · 描述需求','There is a growing demand for reliable information about sustainable products.'],
['It plays an important role in…','它在……中起着重要作用。','口语 / 写作 · 说明作用','Clear communication plays an important role in building trust with customers.'],
['It is worth bearing in mind that…','值得记住的是……','口语 / 写作 · 补充注意点','It is worth bearing in mind that a high number of clicks does not guarantee sales.'],
['This is partly because…','部分原因在于……','口语 / 写作 · 解释原因','Many people prefer online shopping. This is partly because it saves time.'],
['From a practical point of view,…','从实际角度来看，……','口语 / 工作 · 引入分析角度','From a practical point of view, a shorter meeting may be more productive.'],
['I would not go so far as to say that…','我还不至于认为……','口语 · 谨慎评价','I would not go so far as to say that online learning can replace every classroom.'],
['This can be attributed to…','这可以归因于……','议论文 / 报告 · 分析原因','The increase in sales can be attributed to clearer product information.'],
['It gives people the opportunity to…','它给予人们……的机会。','口语 / 写作 · 表达价值','Learning another language gives people the opportunity to explore different cultures.'],
['There is no simple answer to this question.','这个问题没有简单的答案。','口语 · 适合确实需要权衡的问题','There is no simple answer to this question, as different learners have different needs.'],
['The key is to strike a balance.','关键在于取得平衡。','口语 / 议论文 · 总结权衡','The key is to strike a balance between convenience and privacy.'],
['One possible explanation is that…','一种可能的解释是……','议论文 / 工作 · 提出假设','One possible explanation is that customers did not understand the main benefit.'],
['It is becoming increasingly common to…','……正变得越来越普遍。','议论文 · 描述趋势','It is becoming increasingly common to work with colleagues in different countries.'],
['I have gradually come to realise that…','我逐渐意识到……','口语 · 描述认识的变化','I have gradually come to realise that regular practice is more useful than last-minute revision.'],
['This raises the question of whether…','这引出了是否……的问题。','议论文 · 深入讨论','This raises the question of whether companies should collect so much personal data.'],
['It is not necessarily the case that…','并不一定是……','议论文 · 限定观点','It is not necessarily the case that more advertising leads to higher revenue.'],
['I find it particularly useful when…','在……时，我发现它特别有用。','口语 · 结合个人经验','I find it particularly useful when I need to explain an idea to an overseas client.'],
['In the long run, this could…','从长远来看，这可能……','口语 / 写作 · 分析长期影响','In the long run, this could help reduce waste and save resources.'],
['There is a clear distinction between…','……之间存在清楚的区别。','议论文 / 工作 · 区分概念','There is a clear distinction between attracting attention and earning trust.'],
['To a certain extent, I agree.','在一定程度上，我同意。','口语 · 后面需要补充理由或限制','To a certain extent, I agree, but I think personal circumstances also matter.'],
['This does not mean that…','这并不意味着……','议论文 · 避免推论过度','This does not mean that traditional shops will disappear altogether.'],
['The main challenge lies in…','主要挑战在于……','口语 / 工作 · 定位问题','The main challenge lies in adapting the message to a local audience.'],
['It is a matter of finding the right approach.','问题在于找到合适的方法。','口语 · 讨论解决路径','It is a matter of finding the right approach rather than simply spending more money.'],
['Looking back, I would have…','回过头看，我本来会……','口语 · 对过去作反思','Looking back, I would have asked more questions before launching the campaign.']
];
function dailyIndex(){const date=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());return ((Math.floor((Date.parse(date+'T00:00:00Z')-Date.parse('2026-12-07T00:00:00Z'))/86400000)%dailyExpressions.length)+dailyExpressions.length)%dailyExpressions.length}
const homeWithShelf=home;
home=function(){homeWithShelf();const i=dailyIndex(),d=dailyExpressions[i],hero=document.querySelector('.hero');hero.querySelector('.eyebrow').textContent='DAILY EXPRESSION · 雅思表达练习';hero.querySelector('h1').textContent=d[0];hero.querySelector('p').textContent=d[1];hero.querySelector('p').classList.add('daily-meaning');const example=document.createElement('p');example.className='daily-example';example.textContent='例句：'+d[3];hero.querySelector('p').after(example);const tag=document.createElement('span');tag.className='phrase-tag';tag.textContent=d[2];hero.querySelector('button').after(tag)};
document.body.classList.add('sage');render();
let shownDailyIndex=dailyIndex();setInterval(()=>{const next=dailyIndex();if(next!==shownDailyIndex){shownDailyIndex=next;if(page==='home')render()}},60000);
const monthScript=document.createElement('script');monthScript.src='./month.js?v=21';monthScript.onload=()=>{const css=document.createElement('link');css.rel='stylesheet';css.href='./academy.css';document.head.append(css);const js=document.createElement('script');js.src='./academy.js?v=38';js.onload=()=>{const homeCss=document.createElement('link');homeCss.rel='stylesheet';homeCss.href='./home-refresh.css?v=38';document.head.append(homeCss);const homeScript=document.createElement('script');homeScript.src='./home-refresh.js?v=38';homeScript.onload=()=>{if(typeof loadAcademy==='function')loadAcademy().then(()=>{if(page==='home')render();else if(page==='academy')showAcademy()}).catch(()=>{})};document.body.append(homeScript);const extra=document.createElement('script');extra.src='./meaning-image-ui.js?v=38';document.body.append(extra)};document.body.append(js)};document.body.append(monthScript);
