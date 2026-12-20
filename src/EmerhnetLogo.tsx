export default function EmerhnetLogo({compact=false}:{compact?:boolean}){
 return <div className={`emerhnet-logo ${compact?'compact':''}`} aria-label="EMERHNET — Emergency first. Care always.">
  <svg className="emerhnet-mark" viewBox="0 0 120 88" role="img" aria-hidden="true"><path d="M60 79C46 67 12 43 12 23C12 9 24 3 36 6C47 8 55 17 60 23C65 17 73 8 84 6C96 3 108 9 108 23C108 43 74 67 60 79Z" fill="#16A34A"/><path d="M4 45H27L34 36L42 54L51 45H56L62 12L70 70L78 37L85 45H93L100 36L107 45H116" fill="none" stroke="#fff" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round"/><path d="M4 45H27L34 36L42 54L51 45H56L62 12L70 70L78 37L85 45H93L100 36L107 45H116" fill="none" stroke="#0B57D0" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round"/></svg>
  <div className="emerhnet-wording"><strong><span>EMERH</span><em>NET</em></strong><small>— EMERGENCY FIRST. CARE ALWAYS. —</small></div>
 </div>
}
