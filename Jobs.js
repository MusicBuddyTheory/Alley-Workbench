// s: solder points, p: parts [x,y,label], g: grime [x,y,radius]; device space is 640 x 440
const JOBS=[
{id:'tv',name:'Pocket LCD TV',who:'Mrs. Oduya',pay:18,color:'#a8503f',note:'“It was my husband’s ball-game telly. It died when the block flickered.”',thanks:'“Caught the last inning. He’d have yelled at the umpire.”',
 g:[[235,150,48],[390,235,30]],gl:['Dusty screen','Corroded terminal'],s:[[430,130]],p:[[440,250,'fuse']]},
{id:'walk',name:'Cassette Walkman',who:'Dev, night baker',pay:22,color:'#4f6f8f',note:'“Tape drags at 4 a.m. and the dough songs sound sad.”',thanks:'“Songs are back up to speed. Left you a bun.”',
 g:[[300,215,34]],gl:['Dirty tape head'],s:[[210,120],[420,130]],p:[[390,240,'belt']]},
{id:'brick',name:'Handheld Game Brick',who:'Pip, age ten and a half',pay:26,color:'#8d8a78',note:'“Grandpa says the wires in our building are soggy. Please save my score.”',thanks:'“MY SCORE IS STILL THERE. Also the cat says hi.”',
 g:[[250,160,42],[405,145,28],[390,245,30]],gl:['Dusty board','Smudged lens','Worn pad'],s:[],p:[[220,250,'cap'],[310,250,'cap']]},
{id:'calc',name:'Pocket Calculator',who:'Mr. Han, corner grocer',pay:16,color:'#5d6b52',note:'“Third thing this month. Damp power, and none of us will buy new.”',thanks:'“Adds up again. Your tab is still zero.”',
 g:[[250,120,30],[350,120,30],[300,230,34]],gl:['Corroded solar strip','Grimy keys','Sticky contacts'],s:[[420,200]],p:[[410,265,'ribbon']]}];
const BEATS=['First night. Rain, one lamp, nobody at the shutter.','A thank-you note is taped to the awning post.','A stray cat has claimed the dry patch.','The streetlamp hums. You’ve started humming back.','Regulars blame the damp grid. They still keep their old things.','The alley leaves its porch lights on for your shift.'];
const UPGRADES=[['lamp','Brass Clamp Lamp',30,'Warmer, wider light and a magnifier'],['brush','Bristle Brush',25,'Wider, faster cleaning'],['pen','Dialed Solder Pen',40,'Joints melt faster'],['bulbs','Awning string bulbs',25,'Lights in the window'],['fern','Potted fern',20,'Something green by the glass'],['radio','Cassette radio',35,'A low, warm hum']];
function newJob(n){const j=JOBS[n%JOBS.length],dots=([x,y,r])=>{const a=[];for(let i=-r;i<=r;i+=10)for(let k=-r;k<=r;k+=10)if(i*i+k*k<=r*r)a.push([x+i,y+k,1]);return a};
 return{id:j.id,screws:[0,0,0,0],seat:[0,0,0,0],g:j.g.map(dots),s:j.s.map(()=>0),p:j.p.map(()=>false),on:false}}
