/** CSV Validation — strict comma-delimited parser with quoted cells, CRLF, escaped quotes and equal-width records. MIT */
export function parseSpriteCSV(text){
 if(!text.trim())return [];if(text.length>100000)throw Error('Above 100,000 characters');
 const rows=[];let row=[],cell='',quoted=false,closed=false,atStart=true;
 function field(){row.push(cell);cell='';closed=false;atStart=true}
 function record(){field();rows.push(row);row=[]}
 for(let k=0;k<text.length;k++){let c=text[k];if(quoted){if(c==='"'){if(text[k+1]==='"'){cell+='"';k++}else{quoted=false;closed=true}}else cell+=c;continue}
 if(closed&&c!==','&&c!=='\r'&&c!=='\n')throw Error('Unexpected character after quote');if(c==='"'){if(!atStart)throw Error('Quote inside unquoted field');quoted=true;atStart=false;continue}
 if(c===','){field();continue}if(c==='\r'||c==='\n'){if(c==='\r'&&text[k+1]==='\n')k++;record();continue}cell+=c;atStart=false}
 if(quoted)throw Error('Unclosed quote');if(row.length||cell||closed||!atStart||text.endsWith(','))record();if(rows.some(r=>r.length!==rows[0].length))throw Error('Inconsistent column count');return rows
}
export class SpriteCsvValidation extends HTMLElement{
 static formAssociated=true;#i;#v='';#rows=[];#valid=false;
 constructor(){super();this.#i=this.attachInternals();let s=this.attachShadow({mode:'open'});s.innerHTML=`<style>
 :host{display:block;width:min(100%,246px);font:750 12px system-ui;color:#252134}*{box-sizing:border-box}label{display:block;margin-bottom:6px;font-weight:900}textarea{width:100%;min-height:64px;max-height:160px;resize:vertical;border:2px solid #252134;background:#fff8ec;color:#252134;padding:7px;font:800 11px/1.5 monospace;box-shadow:3px 3px #514471}textarea:focus-visible{outline:3px solid #514471;outline-offset:3px}.grid{display:grid;gap:2px;margin-top:8px;max-width:100%}.grid i{background:#dfd7cc;border:1px solid #252134;height:9px}.grid[data-valid] i{background:#22c9b8}.grid[data-bad] i{background:#ff776b}output{display:block;margin-top:6px;font:800 11px monospace;overflow-wrap:anywhere}
 </style><label for="csv">CSV source</label><textarea id="csv" placeholder="name,score" spellcheck="false"></textarea><div class="grid" aria-hidden="true"></div><output aria-live="polite"></output>`;let i=s.querySelector('textarea');i.oninput=()=>{this.value=i.value;this.dispatchEvent(new Event('input',{bubbles:true,composed:true}))};i.onchange=()=>this.dispatchEvent(new Event('change',{bubbles:true,composed:true}))}
 connectedCallback(){this.#paint()}get value(){return this.#v}set value(v){this.#v=String(v);this.#paint()}get rows(){return this.#rows.map(r=>[...r])}get valid(){return this.#valid}checkValidity(){return this.#i.checkValidity()}formResetCallback(){this.value=''}formStateRestoreCallback(v){this.value=v}formDisabledCallback(d){this.#paint(d)}
 #paint(d=this.hasAttribute('disabled')||this.matches(':disabled')){let s=this.shadowRoot,i=s.querySelector('textarea');if(i.value!==this.#v)i.value=this.#v;this.#v=i.value;i.disabled=d;let msg='ENTER CSV',bad=false;this.#rows=[];this.#valid=false;if(this.value.trim())try{this.#rows=parseSpriteCSV(this.value);this.#valid=this.#rows.length>0;msg=this.#rows.length+' ROWS × '+this.#rows[0].length+' COLUMNS'}catch(e){bad=true;msg=e.message}let g=s.querySelector('.grid'),cols=this.#valid?Math.min(8,this.#rows[0].length):4,rs=this.#valid?Math.min(4,this.#rows.length):1;g.style.gridTemplateColumns='repeat('+cols+',1fr)';g.replaceChildren(...Array.from({length:cols*rs},()=>document.createElement('i')));g.toggleAttribute('data-valid',this.#valid);g.toggleAttribute('data-bad',bad);s.querySelector('output').textContent=msg;i.setAttribute('aria-invalid',String(bad));this.#i.setValidity(bad?{customError:true}:{},bad?msg:'',i);this.#i.setFormValue(this.value)}
}
if(!customElements.get('sprite-csv-validation'))customElements.define('sprite-csv-validation',SpriteCsvValidation);
