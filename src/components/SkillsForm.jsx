import { useState } from 'react';
import { X } from 'lucide-react';

export default function SkillsForm({ skills, onChange }) {
  const [draft, setDraft] = useState('');

  function handleInputChange(e) {
    setDraft(e.target.value);
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      e.preventDefault(); 
      addSkill();
    }
  }

  function addSkill() {
    const newSkill = draft.trim(); 
    if (newSkill === '') 
    {
      return;
    }

    if (skills.includes(newSkill)) 
    {
      return; 
    }

    const updatedSkills = [...skills, newSkill];
    onChange(updatedSkills);
    setDraft(''); 
  }

  function removeSkill(skillToRemove) {
    const updatedSkills = [];

    for (let i = 0; i < skills.length; i++) 
    {
      if (skills[i] !== skillToRemove) 
      {
        updatedSkills.push(skills[i]);
      }
    }
    onChange(updatedSkills);
  }

  return (
    <fieldset>
      <legend className="mb-1 text-base font-semibold text-slate-800">Skills</legend>

      <label htmlFor="skill-input" className="block">
        <span className="text-xs font-medium text-slate-500">
          Type a skill and press Enter
        </span>
        <input
          id="skill-input"
          value={draft}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder="e.g. Java"
          className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"/>
      </label>

      <ul className="mt-3 flex flex-wrap gap-2" aria-label="Selected skills">
        {skills.map((skill) => (
          <li key={skill}>
            <span className="flex items-center gap-1 rounded-full bg-indigo-100 px-3 py-1 text-sm text-indigo-700">
              {skill}
              <button
                type="button"
                onClick={() => removeSkill(skill)}
                aria-label={`Remove ${skill}`}
                className="rounded-full hover:text-red-500 cursor-pointer">
                <X size={13} />
              </button>
            </span>
          </li>
        ))}
      </ul>
    </fieldset>
  );
}
