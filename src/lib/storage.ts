import { ensureDataFile, readData, writeData } from './google-drive';
import type { WeekTickData } from './data-model';
import { getToken } from './google-auth';

let cachedData: WeekTickData | null = null;
let saveTimeout: any = null;

export async function load(): Promise<WeekTickData> {
  const token = getToken();
  if (!token) throw new Error('Not signed in');
  
  let fileId = sessionStorage.getItem('weektick_file_id');
  if (!fileId) {
    fileId = await ensureDataFile(token);
    sessionStorage.setItem('weektick_file_id', fileId);
  }
  
  const data = await readData(token, fileId);
  cachedData = data;
  return data;
}

export function getCachedData(): WeekTickData | null {
  return cachedData;
}

export function save(data: WeekTickData, immediate = false): Promise<void> {
  cachedData = data;
  
  return new Promise((resolve, reject) => {
    if (saveTimeout) clearTimeout(saveTimeout);
    
    const performSave = async () => {
      try {
        const token = getToken();
        const fileId = sessionStorage.getItem('weektick_file_id');
        if (!token || !fileId) throw new Error('Not signed in or no file ID');
        
        await writeData(token, fileId, data);
        resolve();
      } catch (err) {
        reject(err);
      }
    };
    
    if (immediate) {
      performSave();
    } else {
      saveTimeout = setTimeout(performSave, 1500);
    }
  });
}
