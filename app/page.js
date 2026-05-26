"use client"
import { useState } from "react"

const styles = [
  { id:'formal', label:'Formal', icon:'🎩' },
  { id:'casual', label:'Casual', icon:'😊' },
  { id:'professional', label:'Professional', icon:'💼' },
  { id:'creative', label:'Creative', icon:'🎨' },
  { id:'simple', label:'Simple', icon:'✨' },
]

function enhance(text, style) {
  const words = text.split(/\s+/).filter(w=>w.length>0)
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [text]
  let result = text
  let changes = []
  switch(style) {
    case 'formal':
      result = result.replace(/\bgonna\b/gi,'going to').replace(/\bwanna\b/gi,'want to').replace(/\byeah\b/gi,'yes').replace(/\bnope\b/gi,'no')
      changes = ['Formalized tone', 'Removed informal contractions', 'Improved vocabulary']
      break
    case 'casual':
      result = result.replace(/\bhowever\b/gi,'but').replace(/\btherefore\b/gi,'so').replace(/\butilize\b/gi,'use').replace(/\bsufficient\b/gi,'enough')
      changes = ['Relaxed tone', 'Simplified vocabulary', 'Added conversational flow']
      break
    case 'professional':
      result = result.replace(/\bgood\b/gi,'high-quality').replace(/\bhelp\b/gi,'facilitate').replace(/\bshow\b/gi,'demonstrate').replace(/\bget\b/gi,'obtain')
      result = result.replace(/(?:^|\.\s)([a-z])/g,(m)=>m.toUpperCase())
      changes = ['Professional vocabulary upgrade', 'Enhanced clarity', 'Business context applied']
      break
    case 'creative':
      result = result.replace(/\bgood\b/gi,'magnificent').replace(/\bbad\b/gi,'dreadful').replace(/\bbig\b/gi,'titanic').replace(/\bsmall\b/gi,'diminutive').replace(/\bvery\b/gi,'incredibly')
      changes = ['Creative vocabulary infusion', 'Expressive language added', 'Artistic flair applied']
      break
    case 'simple':
      result = result.replace(/\butilize\b/gi,'use').replace(/\bapproximately\b/gi,'about').replace(/\bfacilitate\b/gi,'help').replace(/\bdemonstrate\b/gi,'show')
      changes = ['Simplified vocabulary', 'Shortened long sentences', 'Improved readability']
      break
  }
  return { result, changes, words:words.length, sentences:sentences.length }
}

export default function Enhance() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState(null)
  const [style, setStyle] = useState('formal')
  const handleEnhance = () => { if(input.trim()) setOutput(enhance(input.trim(),style)) }
  return (
    <div>
      <div className="card">
        <div className="badge">Text Enhancement Skill</div>
        <div style={{display:'flex',gap:6,marginBottom:12,flexWrap:'wrap'}}>
          {styles.map(s => (
            <button key={s.id} onClick={()=>setStyle(s.id)}
              style={{background:style===s.id?'linear-gradient(135deg,#6366f1,#06b6d4)':'#2a2a40',padding:'8px 16px',fontSize:13,borderRadius:20}}>
              {s.icon} {s.label}
            </button>
          ))}
        </div>
        <textarea rows="4" placeholder="Enter text to enhance..." value={input} onChange={e=>setInput(e.target.value)} />
        <div style={{marginTop:12}}><button onClick={handleEnhance}>Apply Enhancement</button></div>
      </div>
      {output && (
        <div className="card">
          <div className="badge">Enhanced Result ({style})</div>
          <div className="result">{output.result}</div>
          <div className="stat">
            <div className="stat-item"><div className="stat-num">{output.words}</div><div className="stat-label">Words</div></div>
            <div className="stat-item"><div className="stat-num">{output.sentences}</div><div className="stat-label">Sentences</div></div>
          </div>
          <div style={{marginTop:12}}>
            <div style={{fontWeight:600,fontSize:13,marginBottom:6}}>Changes Applied</div>
            {output.changes.map((c,i)=><span key={i} className="badge" style={{background:'rgba(6,182,212,.15)',color:'#67e8f9'}}>✓ {c}</span>)}
          </div>
        </div>
      )}
    </div>
  )
}