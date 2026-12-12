const circuits = [
 {id:"led",name:"Basic LED Circuit",short:"LED + resistor",level:"BEGINNER",desc:"A simple closed circuit that lights an LED.",learn:"A battery provides electrical energy. When the path is closed, current can flow through the resistor and LED. The resistor limits current to help protect the LED.",formula:"Ohm’s law: V = I × R",question:"Why is a resistor used with a basic LED?",answers:["To limit current","To create more battery voltage","To store sound","To open the circuit"],correct:0,note:"The resistor limits current and helps protect the LED.",kind:"led"},
 {id:"series",name:"Series Bulb Circuit",short:"Two bulbs · series",level:"BEGINNER",desc:"Two bulbs share one continuous path.",learn:"In a series circuit, the same current passes through each component. If one bulb or connection opens, the whole path is broken and both bulbs go out.",formula:"Series resistance: Rₜ = R₁ + R₂",question:"What happens if one bulb is disconnected in a series circuit?",answers:["Both bulbs go out","The other gets brighter","Nothing changes","The battery recharges"],correct:0,note:"A series circuit has only one path for current.",kind:"series"},
 {id:"parallel",name:"Parallel Bulb Circuit",short:"Two bulbs · parallel",level:"BEGINNER",desc:"Two bulbs are connected on separate branches.",learn:"A parallel circuit has more than one path. Each branch receives the supply voltage. If one branch opens, the other branch can still work.",formula:"Parallel: 1/Rₜ = 1/R₁ + 1/R₂",question:"If one parallel branch opens, what can happen to the other branch?",answers:["It can remain lit","It must also go out","The battery voltage doubles","Current becomes infinite"],correct:0,note:"Separate branches provide alternative paths.",kind:"parallel"},
 {id:"dual",name:"Dual LED Circuit",short:"Two LEDs",level:"INTERMEDIATE",desc:"Two LED branches with current-limiting resistors.",learn:"Each LED branch has its own resistor. The branches are in parallel, so each LED can operate independently in this simplified model.",formula:"Branch current ≈ (Vₛ − VLED) / R",question:"Why can each LED branch have its own resistor?",answers:["To limit each branch current","To remove the battery","To make wires disappear","To reverse the switch"],correct:0,note:"Separate resistors help set current in each LED branch.",kind:"dual"},
 {id:"motor",name:"DC Motor Circuit",short:"Motor + switch",level:"BEGINNER",desc:"A battery powers a small DC motor.",learn:"A DC motor converts electrical energy into mechanical motion. In this simplified model, the motor is represented by a load with an estimated current draw.",formula:"Electrical power: P = V × I",question:"What energy conversion happens in a motor?",answers:["Electrical to mechanical","Light to sound","Heat to chemical","Mechanical to nuclear"],correct:0,note:"A motor converts electrical energy into movement.",kind:"motor"},
 {id:"buzzer",name:"Buzzer Alert Circuit",short:"Buzzer + switch",level:"BEGINNER",desc:"A switch controls a simple buzzer load.",learn:"When the circuit is closed, current flows through the buzzer. A buzzer uses electrical energy to create sound.",formula:"Power: P = V × I",question:"What does a buzzer convert electrical energy into?",answers:["Sound","Stored fuel","Magnetic data","Water pressure"],correct:0,note:"A buzzer produces sound when powered.",kind:"buzzer"},
 {id:"resistor",name:"Resistor Experiment",short:"Explore resistance",level:"INTERMEDIATE",desc:"Observe how resistance affects current.",learn:"For a fixed voltage, increasing resistance reduces current. This relationship is described by Ohm’s law for an ohmic resistor.",formula:"I = V / R",question:"At a fixed voltage, what happens to current if resistance increases?",answers:["Current decreases","Current increases","Voltage becomes zero","Resistance disappears"],correct:0,note:"Current is inversely proportional to resistance at fixed voltage.",kind:"resistor"},
 {id:"capacitor",name:"Capacitor Charge",short:"RC concept demo",level:"INTERMEDIATE",desc:"Explore a simplified resistor-capacitor charging concept.",learn:"A capacitor stores energy in an electric field. Through a resistor, its voltage rises gradually while charging. This screen demonstrates the concept rather than solving a time-dependent waveform.",formula:"Time constant: τ = R × C",question:"What does a capacitor do?",answers:["Stores electrical energy","Creates unlimited energy","Measures distance","Stops all current forever"],correct:0,note:"A capacitor stores energy in an electric field.",kind:"capacitor"}
];
let selected=0, running=false, switchOn=false;
const $=id=>document.getElementById(id);
const list=$("circuitList"), svg=$("circuitSvg");
function renderList(){list.innerHTML=circuits.map((c,i)=>`<button class="circuit-item ${i===selected?"active":""}" data-index="${i}"><span class="circuit-number">${String(i+1).padStart(2,"0")}</span><span><b>${c.name}</b><small>${c.short}</small></span></button>`).join("");}
function choose(i){selected=i;running=false;switchOn=false;renderList();$("circuitTitle").textContent=circuits[i].name;$("circuitDescription").textContent=circuits[i].desc;$("circuitTag").textContent=circuits[i].level;$("learnTitle").textContent="How this circuit works";$("learnText").textContent=circuits[i].learn;$("formula").textContent=circuits[i].formula;$("question").textContent=circuits[i].question;$("answers").innerHTML=circuits[i].answers.map((a,n)=>`<button class="answer" data-answer="${n}">${String.fromCharCode(65+n)}. ${a}</button>`).join("");$("quizFeedback").textContent="";$("quizFeedback").style.color="";$("powerBtn").textContent="▶ Run simulation";$("switchState").textContent="OFF";$("switchState").classList.remove("on");$("switchState").setAttribute("aria-pressed","false");$("hintText").textContent="Turn the switch ON, then run the simulation.";draw();update();}
function draw(){
 const k=circuits[selected].kind;
 const wire=(d)=>`<path class="wire ${running&&switchOn?"active":""}" d="${d}"/>`;
 const battery=`<g><path class="component" d="M75 145 V195 M90 132 V208"/><text class="component-label" x="55" y="235">BATTERY</text><text class="component-label" x="68" y="120">+</text><text class="component-label" x="91" y="225">−</text></g>`;
 const resistor=(x,y,label="R1")=>`<g><rect class="component" x="${x}" y="${y-12}" width="65" height="24" rx="4"/><text class="component-label" x="${x+18}" y="${y+4}">${label}</text></g>`;
 const led=(x,y,label="LED")=>`<g><circle class="led-glow ${running&&switchOn?"on":""}" cx="${x+12}" cy="${y}" r="27"/><path class="component" d="M${x} ${y-15} L${x+25} ${y} L${x} ${y+15} Z"/><path class="component" d="M${x+29} ${y-17} V${y+17}"/><text class="component-label" x="${x-2}" y="${y+38}">${label}</text></g>`;
 const bulb=(x,y,label)=>`<g><circle class="bulb-glow ${running&&switchOn?"on":""}" cx="${x}" cy="${y}" r="27"/><circle class="component" cx="${x}" cy="${y}" r="17"/><path class="component" d="M${x-9} ${y-9} L${x+9} ${y+9} M${x+9} ${y-9} L${x-9} ${y+9}"/><text class="component-label" x="${x-18}" y="${y+39}">${label}</text></g>`;
 let s="";
 if(k==="led"||k==="resistor"||k==="capacitor"){
   s=wire("M90 145 H190 M255 145 H340 M395 145 H570 V260 H90 V195")+battery+resistor(190,145)+ (k==="led"?led(340,145):k==="capacitor"?`<g><path class="component" d="M350 128 V162 M365 128 V162"/><text class="component-label" x="337" y="185">CAPACITOR</text></g>`:`<g><path class="component" d="M350 128 V162"/><text class="component-label" x="330" y="185">LOAD</text></g>`);
   if(k==="capacitor")s=wire("M90 145 H190 M255 145 H350 M365 145 H570 V260 H90 V195")+battery+resistor(190,145)+`<path class="component" d="M350 125 V165 M365 125 V165"/><text class="component-label" x="330" y="190">C1</text>`;
   s+=`<text class="component-label" x="500" y="130">SWITCH ${switchOn?"CLOSED":"OPEN"}</text><path class="component" d="M570 145 l35 0"/>`;
 } else if(k==="series"){
   s=wire("M90 145 H180 M245 145 H305 M345 145 H415 M455 145 H570 V260 H90 V195")+battery+bulb(325,145,"BULB 1")+bulb(435,145,"BULB 2")+`<text class="component-label" x="500" y="130">SWITCH</text>`;
 } else if(k==="parallel"||k==="dual"){
   s=wire("M90 145 H180 V95 H500 V145 H570 V260 H90 V195")+wire("M180 95 V145 M500 95 V145 M180 95 H500")+battery;
   if(k==="parallel")s+=bulb(310,95,"BULB 1")+bulb(310,195,"BULB 2")+wire("M180 195 H293 M327 195 H500 V95");
   else s+=led(300,95,"LED 1")+led(300,195,"LED 2")+wire("M180 195 H298 M329 195 H500 V95");
 } else {
   s=wire("M90 145 H210 M280 145 H440 M500 145 H570 V260 H90 V195")+battery+`<g><rect class="component" x="210" y="120" width="70" height="50" rx="8"/><text class="component-label" x="224" y="150">${k==="motor"?"MOTOR":k==="buzzer"?"BUZZER":"R LOAD"}</text></g><text class="component-label" x="430" y="130">SWITCH</text>`;
 }
 s+=`<circle class="node" cx="90" cy="145" r="4"/><circle class="node" cx="570" cy="145" r="4"/><text class="component-label" x="290" y="305">${running&&switchOn?"● SIMULATION ACTIVE":"○ SIMULATION IDLE"}</text>`;
 svg.innerHTML=s;
}
function update(){
 const v=+$("voltage").value,r=+$("resistance").value,k=circuits[selected].kind;
 $("voltageValue").textContent=v.toFixed(1)+" V";$("resistanceValue").textContent=r+" Ω";
 const active=running&&switchOn;let current=0, effectiveV=active?v:0, resistance=r, message="Circuit is off. Turn the switch ON and run.";
 if(active){
   if(k==="parallel") {resistance=110;current=v/resistance*1000;}
   else if(k==="dual"){resistance=r/2;current=Math.max(0,(v-2)/resistance*1000);}
   else if(k==="motor"){resistance=90;current=v/resistance*1000;}
   else if(k==="buzzer"){resistance=180;current=v/resistance*1000;}
   else if(k==="capacitor"){resistance=r;current=v/r*1000*.25;}
   else if(k==="series"){resistance=440;current=v/resistance*1000;}
   else if(k==="led"){current=Math.max(0,(v-2)/r*1000);}
   else {current=v/r*1000;}
   message=current>0?"Closed circuit: current is flowing in this simplified model.":"The supply voltage is too low for the LED model.";
 }
 $("voltageOut").innerHTML=(active?v:0).toFixed(2)+' <i>V</i>';$("currentOut").innerHTML=current.toFixed(2)+' <i>mA</i>';$("resistanceOut").innerHTML=Math.round(resistance)+' <i>Ω</i>';$("resultText").textContent=message;$("resultBox").style.borderColor=active?"#246451":"#1d2b40";$("statusText").textContent=active?"SIMULATION RUNNING":"SIMULATOR READY";$("powerBtn").textContent=running?"Ⅱ Stop simulation":"▶ Run simulation";draw();
}
list.addEventListener("click",e=>{const b=e.target.closest("[data-index]");if(b)choose(+b.dataset.index);});
$("voltage").addEventListener("input",update);$("resistance").addEventListener("input",update);
$("switchState").addEventListener("click",()=>{switchOn=!switchOn;$("switchState").textContent=switchOn?"ON":"OFF";$("switchState").classList.toggle("on",switchOn);$("switchState").setAttribute("aria-pressed",String(switchOn));update();});
$("powerBtn").addEventListener("click",()=>{running=!running;update();$("hintText").textContent=running?"Simulation is active. Adjust values to experiment.":"Simulation paused.";});
$("demoBtn").addEventListener("click",()=>choose(selected));$("resetBtn").addEventListener("click",()=>choose(0));
$("answers").addEventListener("click",e=>{const b=e.target.closest("[data-answer]");if(!b)return;const correct=+b.dataset.answer===circuits[selected].correct;document.querySelectorAll(".answer").forEach(x=>{x.disabled=true;if(+x.dataset.answer===circuits[selected].correct)x.classList.add("correct");});if(!correct)b.classList.add("wrong");$("quizFeedback").textContent=correct?"✓ Correct! "+circuits[selected].note:"Not quite. "+circuits[selected].note;$("quizFeedback").style.color=correct?"#5ce0a0":"#ffbd69";});
choose(0);