const injuries=[
{t:'Shoulder Joint',b:['Rotator cuff tendinopathy/tear','Supraspinatus strain','Shoulder impingement','AC joint sprain','SLAP/labrum injury','Dislocation/instability','Biceps tendinitis','Frozen shoulder'],r:'Rehab: pain control → scapular setting → rotator cuff strength → overhead control → throwing/RTS.'},
{t:'Elbow Joint',b:['Tennis elbow','Golfer elbow','UCL sprain','Olecranon bursitis','Little league elbow'],r:'Rehab: load management, wrist ext/flexor strength, grip, shoulder kinetic chain.'},
{t:'Wrist & Hand',b:['TFCC injury','Scaphoid fracture suspicion','Carpal tunnel','De Quervain','Finger sprain','Mallet finger'],r:'Rehab: protect, ROM, grip, proprioception, weight bearing progression.'},
{t:'Cervical Spine',b:['Whiplash','Cervical radiculopathy','Facet pain','Muscle spasm'],r:'Rehab: posture, deep neck flexor, thoracic mobility, nerve glide if indicated.'},
{t:'Thoracic Spine',b:['Thoracic stiffness','Rib dysfunction','Postural pain'],r:'Rehab: extension mobility, rotation mobility, scapular control, breathing drill.'},
{t:'Lumbar Spine',b:['Low back strain','Disc herniation','Facet syndrome','SI joint pain','Spondylolisthesis'],r:'Rehab: pain modulation, core control, hip hinge, glute strength, gradual loading.'},
{t:'Hip Joint',b:['FAI','Labrum tear','Hip flexor strain','Adductor strain','Glute tendinopathy','Piriformis syndrome'],r:'Rehab: hip mobility, glute med/max strength, adductor loading, running progression.'},
{t:'Knee Joint',b:['ACL','PCL','MCL/LCL','Meniscus','Patellar tendinopathy','PFPS','ITB syndrome','Osgood-Schlatter'],r:'Rehab: ROM, quad activation, strength, balance, landing, hop test, RTS.'},
{t:'Ankle & Foot',b:['ATFL/CFL sprain','Syndesmosis','Achilles tendinopathy','Plantar fasciitis','Peroneal tendinopathy','Turf toe','Stress fracture'],r:'Rehab: swelling control, ROM, calf strength, balance, hopping, COD.'}
];
const exercises=[
{t:'Shoulder Exercise',b:['Pendulum','Wall slide','Cane flexion','Sleeper stretch','Band ER/IR','Scaption raise','Face pull','Push-up plus','Medicine ball chest pass']},
{t:'Elbow/Wrist Exercise',b:['Wrist extension eccentric','Wrist flexion curl','Pronation/supination','Grip squeeze','Finger extension band','Closed-chain wrist rock']},
{t:'Spine & Core',b:['Cat camel','Thoracic open book','Dead bug','Bird dog','Side plank','Pallof press','Farmer carry','McGill curl up']},
{t:'Hip Exercise',b:['Glute bridge','Hip thrust','Clamshell','Side lying abduction','Monster walk','Copenhagen plank','RDL','Step up']},
{t:'Knee Exercise',b:['Quad set','SLR','Wall sit','Spanish squat','Leg press','Split squat','Hamstring bridge','Nordic hamstring','Landing drill']},
{t:'Ankle/Foot Exercise',b:['Ankle alphabet','Band inversion/eversion','Calf raise','Soleus raise','Single leg balance','Star excursion','Pogo jump','Line hop']},
{t:'Full Body Strength',b:['Goblet squat','RDL','DB row','Chest press','Shoulder press','Lunge','Farmer carry','Medicine ball slam']},
{t:'Balance & Plyometric',b:['Single leg stance','BOSU balance','Perturbation','Drop landing','Box jump','Lateral bound','Hop and stick','Agility ladder']},
{t:'Return To Sport Drill',b:['Jog progression','Sprint build up','Change of direction','Reactive agility','Sport specific drill','Contact preparation']}
];
const muscles=[
{t:'Upper Body Muscles',b:['Deltoid','Supraspinatus','Infraspinatus','Teres minor','Subscapularis','Biceps','Triceps','Pectoralis major/minor','Trapezius','Rhomboid','Serratus anterior','Latissimus dorsi']},
{t:'Core & Spine Muscles',b:['Rectus abdominis','External/Internal oblique','Transversus abdominis','Multifidus','Erector spinae','Quadratus lumborum','Diaphragm','Pelvic floor']},
{t:'Lower Body Muscles',b:['Glute max/med/min','Iliopsoas','Adductors','Quadriceps','Hamstrings','Gastrocnemius','Soleus','Tibialis anterior/posterior','Peroneals','FHL/FDL']}
];
const tests=[
{t:'Shoulder Special Tests',b:['Neer','Hawkins-Kennedy','Empty Can','Full Can','Drop Arm','Lift Off','Belly Press','Speed','Yergason','O’Brien','Apprehension','Relocation','Sulcus Sign']},
{t:'Elbow/Wrist Tests',b:['Cozen','Mill','Maudsley','Valgus Stress','Moving Valgus','Finkelstein','Watson','TFCC Load','Piano Key','Phalen','Tinel']},
{t:'Spine Tests',b:['Spurling','Cervical Distraction','Upper Limb Tension Test','SLR','Slump','Quadrant Test','Prone Instability','FABER for SIJ']},
{t:'Hip Tests',b:['FABER','FADIR','Scour','Thomas','Ober','Trendelenburg','Ely','Log Roll']},
{t:'Knee Tests',b:['Lachman','Anterior Drawer','Posterior Drawer','Pivot Shift','McMurray','Thessaly','Apley','Valgus Stress','Varus Stress','Clarke','Noble Compression']},
{t:'Ankle/Foot Tests',b:['Anterior Drawer','Talar Tilt','Thompson','Kleiger External Rotation','Squeeze Test','Windlass','Navicular Drop','Ottawa Ankle Rules']}
];
function makeCards(data,id,extra=false){document.getElementById(id).innerHTML=data.map(x=>`<div class="libcard"><h4>${x.t}</h4>${x.b.map(v=>`<span class="badge">${v}</span>`).join('')}${x.r?`<p class="muted">${x.r}</p>`:''}</div>`).join('')}
makeCards(injuries,'injuryList');makeCards(exercises,'exerciseList');makeCards(muscles,'muscleList');makeCards(tests,'testList');
function filterCards(inputId,listId){let q=document.getElementById(inputId).value.toLowerCase();document.querySelectorAll(`#${listId} .libcard`).forEach(c=>c.style.display=c.innerText.toLowerCase().includes(q)?'block':'none')}
function generatePlan(){const injury=document.getElementById('injuryInput').value;const pain=Number(document.getElementById('pain').value||0);const phase=document.getElementById('phase').value;let focus=pain>=7?'Pain control, protect tissue, avoid aggressive loading.':pain>=4?'Control symptoms, restore ROM, start progressive strengthening.':'Progress strength, balance, plyometric and sport-specific drill.';let testsMap={
'Ankle Sprain':'Anterior Drawer, Talar Tilt, Squeeze Test jika high ankle sprain suspected.',
'ACL Injury':'Lachman, Anterior Drawer, Pivot Shift, hop test bila sesuai.',
'Meniscus Injury':'McMurray, Thessaly, Apley, joint line palpation.',
'Shoulder Impingement':'Neer, Hawkins-Kennedy, Empty Can, scapular assessment.',
'Achilles Tendinopathy':'Thompson untuk rupture screen, calf raise endurance, palpation tendon.',
'Low Back Pain':'SLR, Slump, neurological screen, red flag screening.',
'Hamstring Strain':'Resisted knee flexion, SLR ROM, palpation, sprint readiness.',
'Patellar Tendinopathy':'Single leg decline squat, palpation inferior patella, load tolerance.'};
let html=`<h4>Cadangan untuk ${injury}</h4><p><b>Fasa:</b> ${phase} | <b>Pain:</b> ${pain}/10</p><p><b>Fokus utama:</b> ${focus}</p><p><b>Special test dicadang:</b> ${testsMap[injury]}</p><ul><li>Matlamat: ROM baik, pain ≤3/10, teknik movement baik.</li><li>Exercise asas: mobility + isometric + strengthening + balance.</li><li>Progression: naik level jika tiada swelling/sakit bertambah selepas 24 jam.</li><li>RTS: strength dan functional test sekurang-kurangnya 90% berbanding side sihat.</li></ul>`;let r=document.getElementById('aiResult');r.innerHTML=html;r.style.display='block'}
