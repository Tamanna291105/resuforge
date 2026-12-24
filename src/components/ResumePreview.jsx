import { forwardRef } from 'react';

function ResumePreview(props, ref) {
  const data = props.data;
  const template = props.template;
  switch (template) {
    case 'classic':
      return <ClassicTemplate data={data} refProp={ref} />;
    case 'minimalist':
      return <MinimalistTemplate data={data} refProp={ref} />;
    case 'executive':
      return <ExecutiveTemplate data={data} refProp={ref} />;
    case 'creative':
      return <CreativeTemplate data={data} refProp={ref} />;
    case 'modern':
    default:
      return <ModernTemplate data={data} refProp={ref} />;
  }
}
export default forwardRef(ResumePreview);
function ModernTemplate({ data, refProp }) {
  return (
    <div ref={refProp} className="mx-auto w-full max-w-200px bg-white p-6 font-sans">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-slate-800">{data?.personal?.fullName}</h1>
        <p className="text-base text-indigo-600">{data?.personal?.title}</p>
        <p className="mt-1 text-xs text-slate-600">
          {data?.personal?.email} · {data?.personal?.phone} · {data?.personal?.github} · {data?.personal?.linkedin}
        </p>
      </div>

      <hr className="my-4 border-slate-200" />

      <h2 className="text-xs font-bold uppercase text-indigo-600">Summary</h2>
      <p className="mt-1 text-sm text-slate-700">{data?.personal?.summary}</p>

      <h2 className="mt-5 text-xs font-bold uppercase text-indigo-600">Experience</h2>
      {data?.experience?.map(function (entry) {
        return (
          <div key={entry.id} className="mt-2">
            <p className="text-sm font-semibold text-slate-800">
              {entry?.role} — {entry?.company}
            </p>
            <p className="text-xs text-slate-500">
              {entry?.startDate} to {entry?.endDate}
            </p>
            <p className="mt-1 text-sm text-slate-700">{entry?.description}</p>
          </div>
        );
      })}

      <h2 className="mt-5 text-xs font-bold uppercase text-indigo-600">Education</h2>
      {data?.education?.map(function (entry) {
        return (
          <div key={entry.id} className="mt-2">
            <p className="text-sm font-semibold text-slate-800">{entry?.institute}</p>
            <p className="text-xs text-slate-600">
              {entry?.degree}, {entry?.startDate} to {entry?.endDate}
            </p>
            <p className="text-xs text-slate-600">{entry?.details}</p>
          </div>
        );
      })}

      <h2 className="mt-5 text-xs font-bold uppercase text-indigo-600">Skills</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {data?.skills?.map(function (skill) {
          return (
            <span key={skill} className="rounded-md bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700">
              {skill}
            </span>
          );
        })}
      </div>
    </div>
  );
}

function ClassicTemplate({ data, refProp }) {
  return (
    <div ref={refProp} className="mx-auto w-full max-w-200px bg-white p-6 font-serif">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-wide text-slate-900">{data?.personal?.fullName}</h1>
<p className="mt-1 text-lg italic text-slate-700">{data?.personal?.title}</p>
        <p className="mt-2 text-xs text-slate-600">
          {data?.personal?.email} · {data?.personal?.phone} · {data?.personal?.github} · {data?.personal?.linkedin}
        </p>
      </div>

      <hr className="my-5 border-t-2 border-slate-800" />

      <h2 className="text-center text-sm font-bold uppercase tracking-widest text-slate-800">Summary</h2>
      <p className="mt-2 text-center text-sm text-slate-700">{data?.personal?.summary}</p>

      <hr className="my-5 border-slate-300" />

      <h2 className="text-center text-sm font-bold uppercase tracking-widest text-slate-800">Experience</h2>
      {data?.experience?.map(function (entry) {
        return (
          <div key={entry.id} className="mt-3 text-center">
            <p className="text-sm font-semibold text-slate-800">{entry?.role}</p>
            <p className="text-sm italic text-slate-700">{entry?.company}</p>
            <p className="text-[14px] text-slate-500">
              {entry?.startDate} to {entry?.endDate}
            </p>
            <p className="mt-1 text-sm text-slate-700">{entry?.description}</p>
          </div>
        );
      })}

      <hr className="my-5 border-slate-300" />

      <h2 className="text-center text-sm font-bold uppercase tracking-widest text-slate-800">Education</h2>
      {data?.education?.map(function (entry) {
        return (
          <div key={entry.id} className="mt-3 text-center">
            <p className="text-sm font-semibold text-slate-800">{entry?.institute}</p>
            <p className="text-sm italic text-slate-700">{entry?.degree}</p>
            <p className="text-[15px] text-slate-500">
              {entry?.startDate} to {entry?.endDate}
            </p>
            <p className="text-[12px] text-slate-500">{entry?.details}</p>
          </div>
        );
      })}

      <hr className="my-5 border-slate-300" />

      <h2 className="text-center text-sm font-bold uppercase tracking-widest text-slate-800">Skills</h2>
      <p className="mt-2 text-center text-sm text-slate-700">{data?.skills?.join(' · ')}</p>
    </div>
  );
}

function MinimalistTemplate({ data, refProp }) {
  return (
    <div ref={refProp} className="mx-auto w-full max-w-200px bg-white p-6 font-mono">
      <h1 className="text-xl font-bold text-slate-900">{data?.personal?.fullName}</h1>
      <p className="text-sm text-slate-700">{data?.personal?.title}</p>
      <p className="mt-1 text-xs text-slate-600">
        {data?.personal?.email} / {data?.personal?.phone} / {data?.personal?.github} / {data?.personal?.linkedin}
      </p>

      <div className="mt-6 border-l-2 border-slate-800 pl-4">
        <h2 className="text-xs font-bold uppercase text-slate-800">Summary</h2>
        <p className="mt-1 text-sm text-slate-700">{data?.personal?.summary}</p>
      </div>

      <div className="mt-6 border-l-2 border-slate-800 pl-4">
        <h2 className="text-xs font-bold uppercase text-slate-800">Experience</h2>
        {data?.experience?.map(function (entry) {
          return (
            <div key={entry.id} className="mt-2">
              <p className="text-sm font-semibold text-slate-800">
                {entry?.role} at {entry?.company}
              </p>
              <p className="text-xs text-slate-500">
                {entry?.startDate} - {entry?.endDate}
              </p>
              <p className="mt-1 text-sm text-slate-700">{entry?.description}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-6 border-l-2 border-slate-800 pl-4">
<h2 className="text-xs font-bold uppercase text-slate-800">Education</h2>
        {data?.education?.map(function (entry) {
          return (
            <div key={entry.id} className="mt-2">
              <p className="text-sm font-semibold text-slate-800">{entry?.institute}</p>
              <p className="text-xs text-slate-500">
                {entry?.degree}, {entry?.startDate} - {entry?.endDate}
              </p>
              <p className="text-xs text-slate-500">{entry?.details}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-6 border-l-2 border-slate-800 pl-4">
        <h2 className="text-xs font-bold uppercase text-slate-800">Skills</h2>
        <p className="mt-1 text-sm text-slate-700">{data?.skills?.join(', ')}</p>
      </div>
    </div>
  );
}

function ExecutiveTemplate({ data, refProp }) {
  return (
    <div ref={refProp} className="mx-auto w-full max-w-200px bg-white font-sans">
      <div className="bg-slate-900 px-6 py-6 text-white">
        <h1 className="text-2xl font-bold">{data?.personal?.fullName}</h1>
        <p className="text-sm text-slate-200">{data?.personal?.title}</p>
        <p className="mt-2 text-xs text-slate-300">
          {data?.personal?.email} · {data?.personal?.phone} · {data?.personal?.github} · {data?.personal?.linkedin}
        </p>
      </div>

      <div className="p-6">
        <h2 className="text-sm font-bold uppercase tracking-wide text-slate-900">Summary</h2>
        <p className="mt-1 text-sm text-slate-700">{data?.personal?.summary}</p>

        <h2 className="mt-6 text-sm font-bold uppercase tracking-wide text-slate-900">Experience</h2>
        {data?.experience?.map(function (entry) {
          return (
            <div key={entry.id} className="mt-3">
              <p className="text-sm font-bold uppercase text-slate-800">{entry?.role}</p>
              <p className="text-sm text-slate-700">{entry?.company}</p>
              <p className="text-xs text-slate-500">
                {entry?.startDate} to {entry?.endDate}
              </p>
              <p className="mt-1 text-sm text-slate-700">{entry?.description}</p>
            </div>
          );
        })}

        <h2 className="mt-6 text-sm font-bold uppercase tracking-wide text-slate-900">Education</h2>
        {data?.education?.map(function (entry) {
          return (
            <div key={entry.id} className="mt-3">
              <p className="text-sm font-bold uppercase text-slate-800">{entry?.institute}</p>
              <p className="text-sm text-slate-700">{entry?.degree}</p>
              <p className="text-xs text-slate-600">
                {entry?.startDate} to {entry?.endDate}
              </p>
              <p className="text-xs text-slate-600">{entry?.details}</p>
            </div>
          );
        })}

        <h2 className="mt-6 text-sm font-bold uppercase tracking-wide text-slate-900">Skills</h2>
        <p className="mt-1 text-sm text-slate-700">{data?.skills?.join(' | ')}</p>
      </div>
    </div>
  );
}

function CreativeTemplate({ data, refProp }) {
  return (
    <div ref={refProp} className="mx-auto w-full max-w-200px bg-white p-6 font-sans">
      <h1 className="text-2xl font-bold text-slate-900">{data?.personal?.fullName}</h1>
      <p className="text-base text-slate-800">{data?.personal?.title}</p>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="col-span-1 rounded-lg bg-slate-200 p-3">
          <h2 className="text-xs font-bold uppercase text-slate-800">Contact</h2>
          <p className="mt-1 text-xs text-slate-600">{data?.personal?.email}</p>
          <p className="text-xs text-slate-600">{data?.personal?.phone}</p>
          <p className="text-xs text-slate-600">{data?.personal?.github}</p>
          <p className="text-xs text-slate-600">{data?.personal?.linkedin}</p>

          <h2 className="mt-5 text-xs font-bold uppercase text-slate-800">Skills</h2>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {data?.skills?.map(function (skill) {
              return (
                <span key={skill} className="rounded-full bg-white px-2.5 py-1 text-xs font-medium text-slate-700">
                  {skill}
                </span>
              );
            })}
          </div>

          <h2 className="mt-5 text-xs font-bold uppercase text-slate-800">Education</h2>
          {data?.education?.map(function (entry) {
            return (
              <div key={entry.id} className="mt-2">
                <p className="text-xs font-semibold text-slate-700">{entry?.institute}</p>
                <p className="text-xs text-slate-500">{entry?.degree}</p>
                <p className="text-xs text-slate-500">
                  {entry?.startDate} - {entry?.endDate}
                </p>
              </div>
            );
          })}
        </div>

        <div className="col-span-2">
          <h2 className="text-xs font-bold uppercase text-slate-800">Summary</h2>
          <p className="mt-1 text-sm text-slate-700">{data?.personal?.summary}</p>

          <h2 className="mt-5 text-xs font-bold uppercase text-slate-800">Experience</h2>
          {data?.experience?.map(function (entry) {
            return (
              <div key={entry.id} className="mt-3">
                <p className="text-sm font-semibold text-slate-700">
                  {entry?.role} — {entry?.company}
                </p>
                <p className="text-xs text-slate-500">
                  {entry?.startDate} to {entry?.endDate}
                </p>
                <p className="mt-1 text-sm text-slate-700">{entry?.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
