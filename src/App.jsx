import { useRef, useState } from 'react';
import { useReactToPrint } from 'react-to-print';
import {initialData} from './data/initialData.js';
import PersonalForm from './components/PersonalForm.jsx';
import ExperienceForm from './components/ExperienceForm.jsx';
import EducationForm from './components/EducationForm.jsx';
import SkillsForm from './components/SkillsForm.jsx';
import ResumePreview from './components/ResumePreview.jsx';

function App() {
  const[data,setData]=useState(initialData);
  const[activeTab,setActiveTab]=useState('personal');
  const[template,setTemplate]=useState('');
  const previewRef=useRef(null);
  const handlePrint=useReactToPrint({
    contentRef:previewRef,
    documentTitle:data.personal.fullName})

  return (
      <div className="min-h-screen bg-slate-300">
        <header className="flex items-center justify-between border-b border-slate-500 px-4 py-3.5 bg-gray-800">
        <h1 className="text-3xl font-bold text-white">ResuForge</h1>
        <div className='flex gap-3 items-center'>
          <select 
            value={template} 
            onChange={function(e){
              const newTemplate=e.target.value;
              setTemplate(newTemplate);
            }}
            className='rounded-md px-1.5 py-1.5 text-sm font-medium bg-slate-200 text-slate-900 hover:cursor-pointer'>
              <option value="modern">Modern</option>  
              <option value="classic">Classic</option>  
              <option value="minimalist">Minimalist</option>  
              <option value="executive">Executive</option>  
              <option value="creative">Creative</option>  
          </select>
          <button type='button' onClick={handlePrint} className='rounded-md bg-slate-200 px-3 py-1.5  text-sm font-medium text-slate-900 hover:bg-slate-500 hover:cursor-pointer hover:text-white hover:border border-b-white'>Export PDF</button>
        </div>

        </header>
        <div className='flex flex-col md:flex-row gap-6 p-6'>
          <section className='bg-white flex-1 rounded-lg p-5 shadow-xl'>
            <div className='mb-5 flex border-b border-slate-200'>
              <button type='button' 
              onClick={()=>setActiveTab('personal')}
              className={activeTab==='personal'?'flex-1 border-b-2 border-blue-900 px-3 py-2 text-sm font-medium text-blue-900 cursor-pointer':'flex-1 border-b-2 border-transparent px-3 py-2 text-sm font-medium text-slate-500 hover:text-blue-800 cursor-pointer'}>
                Personal 
              </button>
              <button type='button' 
              onClick={()=>setActiveTab('experience')}
              className={activeTab==='experience'?'flex-1 border-b-2 border-blue-900 px-3 py-2 text-sm font-medium text-blue-900 cursor-pointer':'flex-1 border-b-2 border-transparent px-3 py-2 text-sm font-medium text-slate-500 hover:text-blue-800 cursor-pointer'}>
                Experience
              </button>
              <button type='button' 
              onClick={()=>setActiveTab('education')}
              className={activeTab==='education'?'flex-1 border-b-2 border-blue-900 px-3 py-2 text-sm font-medium text-blue-900 cursor-pointer':'flex-1 border-b-2 border-transparent px-3 py-2 text-sm font-medium text-slate-500 hover:text-blue-800 cursor-pointer'}>
                Education
              </button>
              <button type='button' 
              onClick={()=>setActiveTab('skills')}
              className={activeTab==='skills'?'flex-1 border-b-2 border-blue-900 px-3 py-2 text-sm font-medium text-blue-900 cursor-pointer':'flex-1 border-b-2 border-transparent px-3 py-2 text-sm font-medium text-slate-500 hover:text-blue-800 cursor-pointer'}>
                Skills
              </button>
            </div>
            <div className='min-h-125'>
            {activeTab==='personal' &&(<PersonalForm personal={data.personal} onChange={(personal)=>setData({...data,personal})}></PersonalForm>)}
            {activeTab==='experience' &&(<ExperienceForm experience={data.experience} onChange={(experience)=>setData({...data,experience})}></ExperienceForm>)}
            {activeTab==='education' &&(<EducationForm education={data.education} onChange={(education)=>setData({...data,education})}></EducationForm>)}
            {activeTab==='skills' &&(<SkillsForm skills={data.skills} onChange={(skills)=>setData({...data,skills})}></SkillsForm>)}
            </div>
          </section>
          <section className='bg-white flex-1 overflow-auto rounded-lg p-5 shadow-xl'>
           <ResumePreview ref={previewRef} data={data} template={template}></ResumePreview>
          </section>
        </div>
      </div>    
  )
}

export default App
