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

const field: CSSProperties = {width:'100%',background:'#151515',border:'1px solid #59534b',color:'#f4efe8',borderRadius:6,padding:'11px',fontSize:13}
function fileData(file: File): Promise<string> {
  const allowed = ['image/jpeg','image/png','image/webp']
  if (!allowed.includes(file.type) || file.size > 4 * 1024 * 1024) {
    return Promise.reject(new Error('Please use a JPG, PNG or WebP under 4 MB.'))
  }
  return new Promise((resolve,reject)=>{
    const reader = new FileReader()
    reader.onerror = ()=>reject(new Error('Unable to read image.'))
    reader.onload = ()=>typeof reader.result==='string'?resolve(reader.result):reject(new Error('Invalid image.'))
    reader.readAsDataURL(file)
  })
}

export function HotelWelcomeEditor({value,onChange,imageFallback,newHotel=false}:Props) {
  const [error,setError] = useState('')
  const enabled = value.welcomeEnabled ?? (!newHotel && Boolean(value.welcomeImage || imageFallback))
  const change=(patch:Partial<WelcomeSettings>)=>onChange({...value,...patch})
  async function upload(file:File|undefined) {
    if (!file) return
    try {
      setError('')
      const data=await fileData(file)
      change({welcomeImage:data,welcomeEnabled:true})
    } catch(e){setError(e instanceof Error?e.message:'Unable to process image.')}
  }
  return <div style={{background:'#1b1b1a',border:'1px solid #36332e',borderRadius:8,margin:'14px 0',padding:'13px 16px'}}>
    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:12,marginBottom:12}}>
      <span style={{fontFamily:'Georgia,serif',fontSize:17,color:'#e8e1d8'}}>Hotel welcome</span>
      <label style={{display:'inline-flex',alignItems:'center',gap:7,fontSize:12,color:'#dfd4c4',whiteSpace:'nowrap',cursor:'pointer'}}>
        <input type="checkbox" aria-label="Enable hotel welcome screen" checked={enabled} onChange={event=>change({welcomeEnabled:event.target.checked})}/>
        Enable
      </label>
    </div>
    <input aria-label="Upload hotel welcome artwork" style={{...field,padding:7}} type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>void upload(e.target.files?.[0])}/>
    {error&&<p role="alert" style={{fontSize:12,color:'#f4b6a3'}}>{error}</p>}
  </div>
}
