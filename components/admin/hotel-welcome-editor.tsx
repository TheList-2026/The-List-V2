'use client'

import { useState, type CSSProperties } from 'react'

export type WelcomePosition =
  | 'top-left' | 'top-center' | 'top-right'
  | 'middle-left' | 'middle-center' | 'middle-right'
  | 'bottom-left' | 'bottom-center' | 'bottom-right'

export type WelcomeSettings = {
  welcomeEnabled?: boolean
  welcomeImage?: string
  welcomeLogo?: string
  welcomeText?: string
  welcomeDisplayMode?: 'logo' | 'text' | 'both'
  welcomePosition?: WelcomePosition
}

type Props = {
  value: WelcomeSettings
  onChange: (next: WelcomeSettings) => void
  hotelName: string
  imageFallback?: string
  logoFallback?: string
  newHotel?: boolean
}

const positions: WelcomePosition[] = [
  'top-left', 'top-center', 'top-right',
  'middle-left', 'middle-center', 'middle-right',
  'bottom-left', 'bottom-center', 'bottom-right',
]

const field: CSSProperties = {width:'100%',background:'#151515',border:'1px solid #59534b',color:'#f4efe8',borderRadius:6,padding:'11px',fontSize:13}
const heading: CSSProperties = {fontSize:10,letterSpacing:'.12em',color:'#b7ad9e',margin:'14px 0 8px'}
const rowPosition = (p: WelcomePosition): CSSProperties => ({
  position:'absolute',left:p.endsWith('left')?'7%':p.endsWith('center')?'50%':undefined,
  right:p.endsWith('right')?'7%':undefined,
  top:p.startsWith('top')?'7%':p.startsWith('middle')?'50%':undefined,
  bottom:p.startsWith('bottom')?'15%':undefined,
  transform:p.endsWith('center')&&p.startsWith('middle')?'translate(-50%, -50%)':p.endsWith('center')?'translateX(-50%)':p.startsWith('middle')?'translateY(-50%)':undefined,
})

function fileData(file: File, kind: 'image'|'logo'): Promise<string> {
  const allowed = ['image/jpeg','image/png','image/webp']
  if (!allowed.includes(file.type) || file.size > 4 * 1024 * 1024) {
    return Promise.reject(new Error('Please use a JPG, PNG or WebP under 4 MB. Transparent PNG is recommended for logos.'))
  }
  return new Promise((resolve,reject)=>{
    const reader = new FileReader()
    reader.onerror = ()=>reject(new Error('Unable to read image.'))
    reader.onload = ()=>typeof reader.result==='string'?resolve(reader.result):reject(new Error('Invalid image.'))
    reader.readAsDataURL(file)
  })
}

export function HotelWelcomeEditor({value,onChange,hotelName,imageFallback,logoFallback,newHotel=false}:Props) {
  const [error,setError] = useState('')
  const [showPreview,setShowPreview] = useState(true)
  const enabled = value.welcomeEnabled ?? (!newHotel && Boolean(value.welcomeImage || imageFallback))
  const mode = value.welcomeDisplayMode || (value.welcomeLogo || logoFallback ? 'logo' : 'text')
  const position = value.welcomePosition || 'top-right'
  const image = value.welcomeImage || imageFallback
  const logo = value.welcomeLogo || logoFallback
  const text = value.welcomeText || hotelName
  const change=(patch:Partial<WelcomeSettings>)=>onChange({...value,...patch})
  async function upload(file:File|undefined,kind:'image'|'logo') {
    if (!file) return
    try {
      setError('')
      const data=await fileData(file,kind)
      change(kind==='image'?{welcomeImage:data,welcomeEnabled:true}:{welcomeLogo:data,welcomeEnabled:true,welcomeDisplayMode:mode==='text'?'both':'logo'})
    } catch(e){setError(e instanceof Error?e.message:'Unable to process image.')}
  }
  return <details style={{background:'#1b1b1a',border:'1px solid #36332e',borderRadius:8,margin:'14px 0'}}>
    <summary style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:12,padding:'13px 16px',cursor:'pointer',listStyle:'none'}}>
      <span style={{display:'flex',flexDirection:'column',gap:4}}>
        <span style={{fontFamily:'Georgia,serif',fontSize:17,color:'#e8e1d8'}}>Hotel welcome</span>
        <span style={{fontSize:11,color:'#a89f94'}}>Optional opening photograph · logo or text · placement</span>
      </span>
      <span style={{display:'flex',alignItems:'center',gap:12}}>
        <label
          onClick={event=>event.stopPropagation()}
          onKeyDown={event=>event.stopPropagation()}
          style={{display:'inline-flex',alignItems:'center',gap:7,fontSize:12,color:'#dfd4c4',whiteSpace:'nowrap',cursor:'pointer'}}
        >
          <input
            type="checkbox"
            aria-label="Enable hotel welcome screen"
            checked={enabled}
            onChange={event=>change({welcomeEnabled:event.target.checked})}
            onClick={event=>event.stopPropagation()}
          />
          Enable
        </label>
        <span aria-hidden="true" style={{fontSize:12,color:'#a79d90'}}>⌄</span>
      </span>
    </summary>
    <div style={{padding:'5px 17px 18px',borderTop:'1px solid #302e2a'}}> 
    <p style={heading}>FULL-SCREEN HOTEL PHOTOGRAPH</p>
    <input aria-label="Upload hotel welcome photograph" style={{...field,padding:7}} type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>void upload(e.target.files?.[0],'image')}/>
    <div style={{fontSize:11,color:'#a9a096',marginTop:6}}>JPG, PNG or WebP · maximum 4 MB. Portrait photography works best on phones.</div>
    {image && <button type="button" style={{marginTop:8,background:'none',border:0,color:'#d7c09a',fontSize:12,cursor:'pointer'}} onClick={()=>change({welcomeImage:'',welcomeEnabled:false})}>Remove background</button>}

    <p style={heading}>LOGO / TEXT</p>
    <div style={{display:'flex',gap:15,flexWrap:'wrap',fontSize:12,marginBottom:10}}>
      {(['logo','text','both'] as const).map(option=><label key={option} style={{display:'flex',gap:5,alignItems:'center',textTransform:'capitalize'}}><input type="radio" name={newHotel?'new-welcome-mode':'welcome-mode-'+hotelName} checked={mode===option} onChange={()=>change({welcomeDisplayMode:option})}/>{option==='both'?'Logo + text':option==='logo'?'Logo only':'Text only'}</label>)}
    </div>
    {mode!=='text'&&<>
      <input aria-label="Upload hotel logo" style={{...field,padding:7}} type="file" accept="image/png,image/webp,image/jpeg" onChange={e=>void upload(e.target.files?.[0],'logo')}/>
      <div style={{fontSize:11,color:'#a9a096',marginTop:6}}>Transparent PNG recommended so the image shows through.</div>
      {value.welcomeLogo&&<button type="button" style={{marginTop:8,background:'none',border:0,color:'#d7c09a',fontSize:12,cursor:'pointer'}} onClick={()=>change({welcomeLogo:''})}>Remove logo</button>}
    </>}
    {mode!=='logo'&&<>
      <label style={{...heading,display:'block'}} htmlFor={newHotel?'new-welcome-text':'welcome-text'}>WELCOME TITLE</label>
      <input id={newHotel?'new-welcome-text':'welcome-text'} style={field} value={value.welcomeText??hotelName} maxLength={80} placeholder={hotelName||'Hotel name'} onChange={e=>change({welcomeText:e.target.value})}/>
    </>}
    <p style={heading}>LOGO / TEXT POSITION</p>
    <div style={{display:'grid',gridTemplateColumns:'repeat(3,minmax(0,1fr))',gap:7,maxWidth:370}}>
      {positions.map(p=><button key={p} type="button" aria-pressed={position===p} onClick={()=>change({welcomePosition:p})}
        style={{padding:'10px 5px',background:position===p?'#ac9674':'#282725',color:position===p?'#17120f':'#e4ded4',border:'1px solid '+(position===p?'#cfb78b':'#51483d'),borderRadius:5,fontSize:10,cursor:'pointer'}}>
        {p.replace('-',' ')}
      </button>)}
    </div>
    {error&&<p role="alert" style={{fontSize:12,color:'#f4b6a3'}}>{error}</p>}
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:20}}>
      <strong style={{fontSize:11,color:'#bfb5a5',fontWeight:500}}>Welcome screen preview</strong>
      <button type="button" onClick={()=>setShowPreview(x=>!x)} style={{background:'none',border:0,color:'#d8c9b4',cursor:'pointer',fontSize:12}}>{showPreview?'Hide':'Show'}</button>
    </div>
    {showPreview&&<div style={{maxWidth:295,margin:'12px auto 0',padding:7,border:'5px solid #494440',borderRadius:26,background:'#090909'}}>
      <div style={{position:'relative',aspectRatio:'9/16',background:'#171714',overflow:'hidden',borderRadius:16}}>
        {image?<img src={image} alt="Hotel welcome background preview" style={{width:'100%',height:'100%',objectFit:'cover'}}/>:<div style={{display:'grid',placeItems:'center',height:'100%',fontSize:12,color:'#9a9287'}}>Upload a hotel photograph</div>}
        <div style={{position:'absolute',inset:0,background:'linear-gradient(180deg,rgba(0,0,0,.27),transparent 40%,rgba(0,0,0,.4))'}}/>
        {enabled&&<div style={{...rowPosition(position),maxWidth:'83%',textAlign:'center',filter:'drop-shadow(0 2px 7px #0009)'}}>
          {(mode==='logo'||mode==='both')&&(logo?<img src={logo} alt="Hotel logo" style={{display:'block',width:104,height:104,objectFit:'contain',margin:'0 auto'}}/>:<div style={{fontSize:10,color:'white',border:'1px dashed white',padding:12}}>Upload logo</div>)}
          {(mode==='text'||mode==='both')&&<div style={{fontFamily:'Georgia,serif',fontSize:mode==='text'?22:15,color:'#fff',textShadow:'0 2px 10px #000a',marginTop:mode==='both'?5:0}}>{text}</div>}
        </div>}
        <div style={{position:'absolute',left:'50%',bottom:16,transform:'translateX(-50%)',color:'#f8f2ea',fontSize:22}}>⌃</div>
      </div>
    </div>}
    <p style={{fontSize:11,color:'#ada397',lineHeight:1.6,marginTop:12}}>Changes save automatically to this hotel. You can switch the welcome screen off at any time without deleting uploaded images.</p>
    </div>
  </details>
}
