import { DEFAULT_DATA, type WeekTickData } from './data-model';
import { v4 as uuidv4 } from 'uuid';
import { getCurrentWeekKey } from './week-utils';

const FILE_NAME = 'weektick-data.json';

export async function ensureDataFile(token: string): Promise<string> {
  const searchRes = await fetch(`https://www.googleapis.com/drive/v3/files?q=name='${FILE_NAME}' and trashed=false&spaces=drive`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!searchRes.ok) throw new Error('Failed to search Drive');
  const searchData = await searchRes.json();
  
  if (searchData.files && searchData.files.length > 0) {
    return searchData.files[0].id;
  }
  
  // Create new file with pre-populated defaults
  const initialData = JSON.parse(JSON.stringify(DEFAULT_DATA)) as WeekTickData;
  const currentWeek = getCurrentWeekKey();
  
  initialData.habits = [
    { id: uuidv4(), name: 'Wake up at 6:30', color: '#f472b6', emoji: '🌅', logs: {}, createdAt: new Date().toISOString() },
    { id: uuidv4(), name: 'Drink 2L+ water', color: '#60a5fa', emoji: '💧', logs: {}, createdAt: new Date().toISOString() },
    { id: uuidv4(), name: 'Gym', color: '#fb923c', emoji: '🏋️', logs: {}, createdAt: new Date().toISOString() },
    { id: uuidv4(), name: 'Reading 10 pages', color: '#a78bfa', emoji: '📚', logs: {}, createdAt: new Date().toISOString() },
    { id: uuidv4(), name: 'Skincare', color: '#fcd34d', emoji: '✨', logs: {}, createdAt: new Date().toISOString() },
  ];

  initialData.weeks[currentWeek] = {
    weekKey: currentWeek,
    focus: 'Get organized & focused',
    reward: 'Treat myself to a nice dinner',
    affirmation: 'One step at a time.',
    days: {
      monday: { tasks: [{ id: uuidv4(), text: 'Check email & plan week', done: false, createdAt: new Date().toISOString() }, { id: uuidv4(), text: 'Grocery shopping', done: false, createdAt: new Date().toISOString() }] },
      tuesday: { tasks: [{ id: uuidv4(), text: 'Morning workout', done: false, createdAt: new Date().toISOString() }, { id: uuidv4(), text: 'Clean kitchen', done: false, createdAt: new Date().toISOString() }] },
      wednesday: { tasks: [{ id: uuidv4(), text: 'Laundry', done: false, createdAt: new Date().toISOString() }, { id: uuidv4(), text: 'Read industry news', done: false, createdAt: new Date().toISOString() }] },
      thursday: { tasks: [{ id: uuidv4(), text: 'Study / Learn a new skill', done: false, createdAt: new Date().toISOString() }] },
      friday: { tasks: [{ id: uuidv4(), text: 'Review week progress', done: false, createdAt: new Date().toISOString() }, { id: uuidv4(), text: 'Meet up with friends', done: false, createdAt: new Date().toISOString() }] },
      saturday: { tasks: [{ id: uuidv4(), text: 'Vacuum the house', done: false, createdAt: new Date().toISOString() }, { id: uuidv4(), text: 'Relax & recharge', done: false, createdAt: new Date().toISOString() }] },
      sunday: { tasks: [{ id: uuidv4(), text: 'Meal preparation', done: false, createdAt: new Date().toISOString() }] },
    }
  };

  const metadata = {
    name: FILE_NAME,
    mimeType: 'application/json'
  };
  const form = new FormData();
  form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
  form.append('file', new Blob([JSON.stringify(initialData)], { type: 'application/json' }));
  
  const createRes = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: form
  });
  if (!createRes.ok) throw new Error('Failed to create file');
  const createData = await createRes.json();
  return createData.id;
}

export async function readData(token: string, fileId: string): Promise<WeekTickData> {
  const res = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}?alt=media`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  if (!res.ok) throw new Error('Failed to read file');
  return res.json();
}

export async function writeData(token: string, fileId: string, data: WeekTickData): Promise<void> {
  const res = await fetch(`https://www.googleapis.com/upload/drive/v3/files/${fileId}?uploadType=media`, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error('Failed to write file');
}
