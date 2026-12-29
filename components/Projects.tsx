import React, { useState, useMemo, useEffect } from 'react';
import { ExternalLink, Github, Play, X } from 'lucide-react';
import { PROJECTS, CATEGORIES } from '../constants';
import { Project } from '../types';

const EXCLUDE_REPOS = [
  'demo-2',
  'portfolio',
  'nftpreviewcard',
  'xpagination',
  'fetch-joke-application',
  'square-circle-application',
  'alphabets-application-with-backspace-key',
];

const IMAGE_MAP: Record<string, string> = {
  'github-and-display': 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=800&q=80&auto=format&fit=crop',
  'github-and-display.': 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=800&q=80&auto=format&fit=crop',
  'public-holidays': 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800&q=80&auto=format&fit=crop',
  'countrie': 'https://images.unsplash.com/photo-1521295121783-8a321d551ad2?w=800&q=80&auto=format&fit=crop',
  'parity-application': 'https://images.unsplash.com/photo-1635372722656-389f87a94b37?w=800&q=80&auto=format&fit=crop',
  'add-to-list-application': 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80&auto=format&fit=crop',
  'table-data-applicaiton': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80&auto=format&fit=crop',
  'xintrosection': 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80&auto=format&fit=crop',
  'xmultistep': 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80&auto=format&fit=crop',
  'xorder_summary': 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80&auto=format&fit=crop',
  'classcomp': 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80&auto=format&fit=crop',
  'countriessearch': 'https://images.unsplash.com/photo-1521295121783-8a321d551ad2?w=800&q=80&auto=format&fit=crop',
  'calculator': 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=800&q=80&auto=format&fit=crop',
  'xstates': 'https://images.unsplash.com/photo-1524661136-423995f22d0b?w=800&q=80&auto=format&fit=crop',
  'xcounter': 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80&auto=format&fit=crop',
  'xdisplay-name': 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80&auto=format&fit=crop',
};
const getImage = (name: string) =>
  IMAGE_MAP[name.toLowerCase()] ||
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80&auto=format&fit=crop';

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [githubProjects, setGithubProjects] = useState<Project[]>([]);

  useEffect(() => {
    fetch("https://api.github.com/users/Saravanakumars07/repos?per_page=100&sort=updated")
      .then(res => res.json())
      .then((repos: any[]) => {
        if (!Array.isArray(repos)) return;
        setGithubProjects(repos
          .filter(r => !r.fork)
          .filter(r => !EXCLUDE_REPOS.includes(r.name.toLowerCase()))
          .map(repo => ({
            id: String(repo.id),
            title: repo.name.replace(/[-_]/g, " "),
            category: ["Frontend", "JavaScript"],
            description: repo.description || "GitHub project by Saravanakumar S",
            tech: [repo.language || "JavaScript"],
            image: getImage(repo.name),
            githubLink: repo.html_url,
            liveLink: repo.homepage || undefined,
          })));
      })
      .catch(() => setGithubProjects([]));
  }, []);

  const allProjects = useMemo(() => [
    ...PROJECTS,
    ...githubProjects.filter(g => !PROJECTS.some(p => p.githubLink.toLowerCase() === g.githubLink.toLowerCase()))
  ], [githubProjects]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return allProjects;
    return allProjects.filter(p => p.category.includes(activeFilter as any));
  }, [activeFilter, allProjects]);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedProject]);

  return (
    <section id="projects" className="py-20 bg-white dark:bg-slate-900 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">Featured Projects</h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">Explore my recent work in Full Stack Development</p>
        </div>
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setActiveFilter(c)} className={`px-6 py-2 rounded-full text-sm font-medium ${activeFilter === c ? 'bg-indigo-600 text-white shadow-md scale-105' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}`}>{c}</button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map(project => (
            <div key={project.id} className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-700 flex flex-col group">
              <div className="relative h-56 overflow-hidden">
                <img src={project.image} alt={project.title} loading="lazy" onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80&auto=format&fit=crop'; }} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 rounded-full text-xs font-bold text-indigo-600">{project.category[0]}</div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{project.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-4 flex-1 text-sm">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech?.map(t => <span key={t} className="px-2 py-1 text-xs rounded bg-indigo-50 dark:bg-slate-700 text-indigo-600 dark:text-indigo-300">{t}</span>)}
                </div>
                <div className="flex gap-4 mt-auto">
                  <a href={project.githubLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-300 hover:text-indigo-600"><Github size={18} />Code</a>
                  {project.liveLink && <a href={project.liveLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-300 hover:text-indigo-600"><ExternalLink size={18} />Live Demo</a>}
                  {project.video && <button onClick={() => setSelectedProject(project)} className="flex items-center gap-2 font-medium"><Play size={18} />Watch Demo</button>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {selectedProject && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80" onClick={() => setSelectedProject(null)}>
          <div className="relative w-full max-w-5xl bg-slate-900 rounded-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
            <button onClick={() => setSelectedProject(null)} className="absolute top-4 right-4 z-20 p-2 bg-black/50 text-white rounded-full"><X size={24} /></button>
            <video src={selectedProject.video} poster={selectedProject.image} controls autoPlay className="w-full aspect-video object-contain bg-black" />
            <div className="p-6 bg-white dark:bg-slate-900">
              <h3 className="text-2xl font-bold dark:text-white">{selectedProject.title}</h3>
              <p className="text-slate-600 dark:text-slate-300">{selectedProject.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;