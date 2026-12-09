import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { projects } from './data';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Selected Works',
    description: 'Engineering projects, data analysis, and web applications, including an interactive case study of sentiment and stock prediction.',
};

export default function ProjectsPage() {
    return (
        <div className="space-y-16">
            <header className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-12">
                    <h1 className="text-xs font-bold uppercase tracking-[0.2em] mb-4 !text-black dark:!text-white">Selected Works</h1>
                </div>
            </header>

            <Link
                href="/fall-2026"
                className="group flex items-center justify-between gap-4 rounded-sm border border-stone-200 bg-white px-5 py-5 text-foreground transition-colors hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-4 md:px-7 dark:border-neutral-700 dark:bg-neutral-900 dark:hover:bg-neutral-800"
            >
                <div>
                    <p className="mb-2 font-mono text-xs tracking-wider uppercase text-stone-600 dark:text-stone-300">Fall 2026 recap</p>
                    <h2 className="text-2xl font-bold tracking-tight">What I built this fall.</h2>
                </div>
                <ArrowRight aria-hidden="true" className="size-5 shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                {projects.map((project, index) => (
                    <Link
                        href={`/projects/${project.slug}`}
                        key={index}
                        className="group cursor-pointer space-y-4 block"
                    >
                        {/* Thumbnail */}
                        <div className="aspect-[4/3] bg-gray-100 dark:bg-gray-900 group-hover:bg-gray-200 dark:group-hover:bg-gray-800 transition-colors w-full overflow-hidden rounded-sm relative">
                            {project.thumbnail && (
                                <img
                                    src={project.thumbnail}
                                    alt={project.title}
                                    className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                                />
                            )}
                        </div>

                        <div className="flex justify-between items-baseline border-b border-gray-200 dark:border-gray-800 pb-2">
                            <h2 className="text-xl font-bold tracking-tight !text-black dark:!text-white">{project.title}</h2>
                            <span className="text-xs !text-black dark:!text-white font-mono">{project.year}</span>
                        </div>
                        <div className="flex justify-between items-start text-sm !text-black dark:!text-white">
                            <span>{project.category}</span>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
