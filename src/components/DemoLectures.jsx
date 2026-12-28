'use client';

import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { Photo } from './ui';
import { coursePhoto } from '../data/content';
import { cn, safeUrl, youtubeId } from '../lib/utils';

const Lecture = ({ lecture }) => {
  const [playing, setPlaying] = useState(false);
  const id = youtubeId(lecture.videoUrl);
  const link = safeUrl(lecture.videoUrl);
  const frame = 'relative aspect-video overflow-hidden bg-primary';
  const play = <span className="absolute inset-0 grid place-items-center bg-primary/35 transition-colors group-hover:bg-primary/20"><span className="grid h-14 w-14 place-items-center rounded-full bg-accent text-accent-foreground shadow-lg"><Play className="ml-0.5 h-6 w-6" fill="currentColor" aria-hidden="true" /></span></span>;
  const cover = id
    // eslint-disable-next-line @next/next/no-img-element
    ? <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="h-full w-full object-cover" />
    : <Photo src={coursePhoto(lecture.course)} sizes="(min-width: 1024px) 33vw, 100vw" className="h-full w-full rounded-none" />;

  return (
    <article className="paper-card flex flex-col overflow-hidden rounded-xl">
      {playing ? (
        <div className={frame}><iframe className="h-full w-full border-0" src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={lecture.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen /></div>
      ) : id ? (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`Play ${lecture.title}`} className={cn(frame, 'group block w-full cursor-pointer')}>{cover}{play}</button>
      ) : link ? (
        <a href={link} target="_blank" rel="noreferrer" aria-label={`Watch ${lecture.title}`} className={cn(frame, 'group block')}>{cover}{play}</a>
      ) : (
        <div className={frame}>{cover}<span className="absolute inset-0 bg-primary/45" /><span className="absolute left-3 top-3 rounded-full bg-card px-3 py-1 text-xs font-semibold text-foreground">Coming soon</span></div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <p className="flex justify-between gap-3 text-xs font-semibold text-muted-foreground"><span>{lecture.course}</span>{lecture.duration && <span>{lecture.duration}</span>}</p>
        <h3 className="mt-1.5 font-display text-lg font-semibold tracking-tight">{lecture.title}</h3>
        {lecture.description && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{lecture.description}</p>}
      </div>
    </article>
  );
};

// Free demo lectures, two or so per course, filtered by course.
const DemoLectures = ({ lectures }) => {
  const courses = [...new Set(lectures.map((l) => l.course).filter(Boolean))];
  const [course, setCourse] = useState(courses[0]);
  const shown = lectures.filter((l) => !course || l.course === course);
  return (
    <>
      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Choose a course">
        {courses.map((c) => (
          <button key={c} type="button" aria-pressed={c === course} onClick={() => setCourse(c)} className={cn('cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors', c === course ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card text-foreground hover:bg-background')}>{c}</button>
        ))}
      </div>
      <div className={cn('mt-6 grid gap-5 sm:grid-cols-2', shown.length > 2 && 'lg:grid-cols-3')}>
        {shown.map((l) => <Lecture key={`${l.course}-${l.title}-${l.videoUrl}`} lecture={l} />)}
      </div>
    </>
  );
};

export default DemoLectures;
