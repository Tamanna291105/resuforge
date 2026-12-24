export default function PersonalForm({personal, onChange}){
  function handleFullNameChange(e){
    onChange({...personal,fullName:e.target.value});
  }
  function handleTitleChange(e){
    onChange({...personal,title:e.target.value});
  }
  function handleEmailChange(e){
    onChange({...personal,email:e.target.value});
  }
  function handlePhoneChange(e){
    onChange({...personal,phone:e.target.value});
  }
  function handleGithubChange(e){
    onChange({...personal,github:e.target.value});
  }
  function handleLinkedinChange(e){
    onChange({...personal,linkedin:e.target.value});
  }
  function handleSummaryChange(e){
    onChange({...personal,summary:e.target.value});
  }
  return (
    <fieldset className="space-y-4">
      <legend className="mb-1 text-base font-semibold text-slate-800">Personal Information</legend>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label htmlFor="fullName" className="block">
          <span className="text-sm font-medium text-slate-600">Full Name</span>
          <input id="fullName" value={personal.fullName} onChange={handleFullNameChange} className="mt-1 w-full rounded-md border border-slate-400 px-3 py-2 text-sm text-slate-800 focus:border-slate-600 focus:outline-none focus:ring-1 focus:ring-slate-600"/>
        </label>
        <label htmlFor="title" className="block">
          <span className="text-sm font-medium text-slate-600">Title</span>
          <input id="title" value={personal.title} onChange={handleTitleChange} className="mt-1 w-full rounded-md border border-slate-400 px-3 py-2 text-sm text-slate-800 focus:border-slate-600 focus:outline-none focus:ring-1 focus:ring-slate-600"/>
        </label>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label htmlFor="email" className="block">
          <span className="text-sm font-medium text-slate-600">Email</span>
          <input type="email" id="email" value={personal.email} onChange={handleEmailChange} className="mt-1 w-full rounded-md border border-slate-400 px-3 py-2 text-sm text-slate-800 focus:border-slate-600 focus:outline-none focus:ring-1 focus:ring-slate-600"/>
        </label>
        <label htmlFor="phone" className="block">
          <span className="text-sm font-medium text-slate-600">Phone</span>
          <input type="tel" id="phone" value={personal.phone} onChange={handlePhoneChange} className="mt-1 w-full rounded-md border border-slate-400 px-3 py-2 text-sm text-slate-800 focus:border-slate-600 focus:outline-none focus:ring-1 focus:ring-slate-600"/>
        </label>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label htmlFor="github" className="block">
          <span className="text-sm font-medium text-slate-600">Github</span>
          <input id="github" value={personal.github} onChange={handleGithubChange} className="mt-1 w-full rounded-md border border-slate-400 px-3 py-2 text-sm text-slate-800 focus:border-slate-600 focus:outline-none focus:ring-1 focus:ring-slate-600"/>
        </label>
        <label htmlFor="linkedin" className="block">
          <span className="text-sm font-medium text-slate-600">LinkedIn</span>
          <input id="linkedin" value={personal.linkedin} onChange={handleLinkedinChange} className="mt-1 w-full rounded-md border border-slate-400 px-3 py-2 text-sm text-slate-800 focus:border-slate-600 focus:outline-none focus:ring-1 focus:ring-slate-600"/>
        </label>
      </div>

      <label htmlFor="summary" className="block">
          <span className="text-sm font-medium text-slate-600">Summary</span>
          <textarea id="summary" rows="4" value={personal.summary} onChange={handleSummaryChange} className="mt-1 w-full rounded-md border border-slate-400 px-3 py-2 text-sm text-slate-800 focus:border-slate-600 focus:outline-none focus:ring-1 focus:ring-slate-600"/>
        </label>
     </fieldset>
  );
}
