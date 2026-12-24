import { Plus, Trash2 } from 'lucide-react';

function createEmptyEducation() {
  return {
    id:` edu-${Date.now()}`,
    institute: '',
    degree: '',
    startDate: '',
    endDate: '',
    details: '',
  };
}

export default function EducationForm({ education, onChange }) {
  function updateEntry(id, field, value) {
    const updatedList = [];

    for (let i = 0; i < education.length; i++) {
      const entry = education[i];

      if (entry.id === id) {
        const updatedEntry = { ...entry, [field]: value };
        updatedList.push(updatedEntry);
      } else {
        updatedList.push(entry);
      }
    }

    onChange(updatedList);
  }

  function removeEntry(id) {
    const remainingList = [];

    for (let i = 0; i < education.length; i++) {
      const entry = education[i];
      if (entry.id !== id) {
        remainingList.push(entry);
      }
    }

    onChange(remainingList);
  }

  function addEntry() {
    const newList = [...education, createEmptyEducation()];
    onChange(newList);
  }

  return (
    <fieldset className="space-y-5">
      <legend className="mb-1 text-base font-semibold text-slate-800">Education</legend>

      {education.map((entry, index) => (
        <div key={entry.id} className="rounded-lg border border-slate-200 p-4">
          <div className="mb-3 flex items-start justify-between gap-2">
            <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
              <label htmlFor={`institute-${entry.id}`} className="block">
                <span className="text-xs font-medium text-slate-500">Institute</span>
                <input
                  id={`institute-${entry.id}`}
                  value={entry.institute}
                  onChange={(e) => updateEntry(entry.id, 'institute', e.target.value)}
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </label>
              <label htmlFor={`degree-${entry.id}`} className="block">
                <span className="text-xs font-medium text-slate-500">Degree</span>
                <input
                  id={`degree-${entry.id}`}
                  value={entry.degree}
                  onChange={(e) => updateEntry(entry.id, 'degree', e.target.value)}
                  className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </label>
            </div>

            <button
              type="button"
              onClick={() => removeEntry(entry.id)}
              aria-label={`Remove education ${index + 1}`}
              className="mt-5 shrink-0 rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500">
              <Trash2 size={16} />
            </button>
          </div>

          <div className="mb-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label htmlFor={`edu-start-${entry.id}`} className="block">
              <span className="text-xs font-medium text-slate-500">Start year</span>
              <input
                id={`edu-start-${entry.id}`}
                value={entry.startDate}
                onChange={(e) => updateEntry(entry.id, 'startDate', e.target.value)}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"/>
            </label>
            <label htmlFor={`edu-end-${entry.id}`} className="block">
              <span className="text-xs font-medium text-slate-500">End year</span>
              <input
                id={`edu-end-${entry.id}`}
                value={entry.endDate}
                onChange={(e) => updateEntry(entry.id, 'endDate', e.target.value)}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"/>
            </label>
          </div>

          <label htmlFor={`details-${entry.id}`} className="block">
            <span className="text-xs font-medium text-slate-500">CGPA</span>
            <input
              id={`details-${entry.id}`}
              value={entry.details}
              onChange={(e) => updateEntry(entry.id, 'details', e.target.value)}
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"/>
          </label>
        </div>
      ))}

      <button
        type="button"
        onClick={addEntry}
        className="flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700">
        <Plus size={16} /> Add education
      </button>
    </fieldset>
  );
}
