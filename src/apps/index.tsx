import type { ComponentType, ReactNode } from 'react';
import {
  AboutIcon,
  CareerIcon,
  GalleryIcon,
  GameIcon,
  NotesIcon,
  ProjectsIcon,
  TrashIcon,
} from '../icons';
import type { Win } from '../wm';
import { About } from './About';
import { Career } from './Career';
import { Notes, Trash } from './Extras';
import { Gallery } from './Gallery';
import { Game } from './Game';
import { ProjectDetail, Projects } from './Projects';

export interface AppProps {
  win: Win;
  openApp: (appId: string) => void;
  openProject: (slug: string) => void;
}

export interface AppDef {
  id: string;
  title: string;
  w: number;
  h: number;
  component: ComponentType<AppProps>;
  /** Apps with an icon appear on the desktop. */
  icon?: ReactNode;
}

export const apps: AppDef[] = [
  { id: 'about', title: 'About me', w: 460, h: 440, component: About, icon: <AboutIcon /> },
  { id: 'career', title: 'Career', w: 620, h: 560, component: Career, icon: <CareerIcon /> },
  { id: 'projects', title: 'Projects', w: 560, h: 480, component: Projects, icon: <ProjectsIcon /> },
  { id: 'gallery', title: 'Photos', w: 680, h: 520, component: Gallery, icon: <GalleryIcon /> },
  { id: 'game', title: 'Shutterbug', w: 520, h: 460, component: Game, icon: <GameIcon /> },
  { id: 'notes', title: 'notes.txt', w: 400, h: 400, component: Notes, icon: <NotesIcon /> },
  { id: 'trash', title: 'Trash', w: 420, h: 340, component: Trash, icon: <TrashIcon /> },
  { id: 'project', title: 'Project', w: 560, h: 560, component: ProjectDetail },
];

export const appById = (id: string) => apps.find((a) => a.id === id);
