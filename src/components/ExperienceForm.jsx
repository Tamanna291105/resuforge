import { Plus, Trash2 } from 'lucide-react';

function createEmptyExperience() {
  return {
    id: `exp-${Date.now()}`,
    company: '',
    role: '',
    startDate: '',
    endDate: '',
    description: '',
  };
}
export default function ExperienceForm({ experience, onChange }) {
  function updateEntry(id, field, value) {
    const updatedList = []; 
    for (let i = 0; i < experience.length; i++) {
      const entry = experience[i];
      if (entry.id === id) 
      {
        const updatedEntry = { ...entry, [field]: value };
        updatedList.push(updatedEntry);
      } 
      else 
      {
        updatedList.push(entry);
      }
    }
    onChange(updatedList);
  }
  function removeEntry(id) {
    const remainingList = [];

    for (let i = 0; i < experience.length; i++) {
      const entry = experience[i];
      if (entry.id !== id) {
        remainingList.push(entry); 
      }
    }
    onChange(remainingList);
  }

  function addEntry() {
    const newList = [...experience, createEmptyExperience()];
    onChange(newList);
  }

  return (
    <fieldset className="space-y-5">
      <legend className="mb-1 text-base font-semibold text-slate-800">Experience</legend>

      {experience.map((entry, index) => (
        <div key={entry.id} className="rounded-lg border border-slate-200 p-4">
          <div className="mb-3 flex items-start justify-between gap-2">
            <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
              <label htmlFor={`company-${entry.id}`} className="block">
                <span className="text-xs font-medium text-slate-500">Company</span>
                <input
                  id={`company-${entry.id}`}
                  value={entry.company}
                  onChange={(e) => updateEntry(entry.id, 'company', e.target.value)}
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"/>
              </label>
              <label htmlFor={`role-${entry.id}`} className="block">
                <span className="text-xs font-medium text-slate-500">Role</span>
                <input
                  id={`role-${entry.id}`}
                  value={entry.role}
                  onChange={(e) => updateEntry(entry.id, 'role', e.target.value)}
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"/>
              </label>
            </div>

            <button
              type="button"
              onClick={() => removeEntry(entry.id)}
              aria-label={`Remove experience ${index + 1}`}
              className="mt-5 shrink-0 rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500">
              <Trash2 size={16} />
            </button>
          </div>

          <div className="mb-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label htmlFor={`start-${entry.id}`} className="block">
              <span className="text-xs font-medium text-slate-500">Start date</span>
              <input
                id={`start-${entry.id}`}
                value={entry.startDate}
                onChange={(e) => updateEntry(entry.id, 'startDate', e.target.value)}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"/>
            </label>
            <label htmlFor={`end-${entry.id}`} className="block">
              <span className="text-xs font-medium text-slate-500">End date</span>
              <input
                id={`end-${entry.id}`}
                placeholder="Present"
                value={entry.endDate}
                onChange={(e) => updateEntry(entry.id, 'endDate', e.target.value)}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"/>
            </label>
          </div>

          <label htmlFor={`desc-${entry.id}`} className="block">
            <span className="text-xs font-medium text-slate-500">Description</span>
            <textarea
              id={`desc-${entry.id}`}
              rows={3}
              value={entry.description}
              onChange={(e) => updateEntry(entry.id, 'description', e.target.value)}
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"/>
          </label>
        </div>
      ))}

      <button
        type="button"
        onClick={addEntry}
        className="flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700">
        <Plus size={16} /> Add experience
      </button>
    </fieldset>
    );
}
