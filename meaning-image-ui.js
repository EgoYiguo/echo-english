function applyMeaningImages(){
 if(!academyData||!academyMeaningImages)return;
 const day=academyData.days[lessonDay],cardsMode=academyMode==='cards';
 const asset=cardsMode?academyMeaningImages.entries[day.id+':'+academyWord]:academyMeaningImages.days[String(day.id)];
 const image=cardsMode?app.querySelector('.academy-word-image img'):app.querySelector('#academyContent .academy-card-image');
 if(cardsMode&&(!asset||asset.word?.toLowerCase()!==day.vocabulary[academyWord]?.word?.toLowerCase())){app.querySelector('.academy-word-image')?.remove();app.querySelectorAll('#academyContent .academy-credit').forEach(p=>p.remove());return}
 if(!cardsMode){app.querySelectorAll('#academyContent .academy-card-image,#academyContent .academy-credit').forEach(el=>el.remove());return}
 app.querySelectorAll('#academyContent .academy-credit').forEach(p=>p.remove());
 if(!asset||!image)return;
 const source='./'+asset.file;if(image.getAttribute('src')!==source)image.src=source;image.classList.add('meaning-learning-image');image.classList.toggle('meaning-diagram',asset.type==='diagram');
 image.alt=cardsMode&&!academyReveal?'词义联想图，点击中文与用法揭晓':asset.hint;
 image.decoding='async';
 image.onerror=()=>{const panel=image.parentElement;if(panel.querySelector('.meaning-image-retry'))return;const button=document.createElement('button');button.className='meaning-image-retry';button.textContent='重新加载图片';button.onclick=()=>{image.src=source+'?retry='+Date.now()};panel.append(button)};
 image.onload=()=>image.parentElement.querySelector('.meaning-image-retry')?.remove();
 if(!cardsMode||!academyReveal)app.querySelectorAll('.meaning-image-note').forEach(p=>p.remove());
 if(cardsMode&&academyReveal){const meaning=app.querySelector('.structured-meaning');if(meaning&&!meaning.querySelector('.meaning-image-note')){const note=document.createElement('p');note.className='meaning-image-note';note.textContent=asset.hint;meaning.append(note)}}
}
const beforeMeaningImageShow=showAcademy;showAcademy=function(){beforeMeaningImageShow();applyMeaningImages()};
if(page==='academy')applyMeaningImages();
const examPlanScript=document.createElement('script');
examPlanScript.src='./exam-plan.js?v=36';
document.body.append(examPlanScript);




