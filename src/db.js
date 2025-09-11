import Dexie from 'dexie';

export const db = new Dexie('mastermailDB');
db.version(1).stores({
  emails: '++id,sender,email,subject,time,unread,starred',
  settings: 'key'
});
