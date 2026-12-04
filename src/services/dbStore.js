const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', '..', 'data');
const DB_FILE = path.join(DATA_DIR, 'shopledger-db.json');

const DEFAULT_STATE = {
  users: [],
  shops: [],
  items: [],
  tx: [],
  mail: []
};

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readState() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      return { ...DEFAULT_STATE };
    }
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      users: Array.isArray(parsed.users) ? parsed.users : [],
      shops: Array.isArray(parsed.shops) ? parsed.shops : [],
      items: Array.isArray(parsed.items) ? parsed.items : [],
      tx: Array.isArray(parsed.tx) ? parsed.tx : [],
      mail: Array.isArray(parsed.mail) ? parsed.mail : []
    };
  } catch (err) {
    console.error('Error reading ShopLedger DB file:', err);
    return { ...DEFAULT_STATE };
  }
}

function writeState(state) {
  ensureDataDir();
  const clean = {
    users: Array.isArray(state.users) ? state.users : [],
    shops: Array.isArray(state.shops) ? state.shops : [],
    items: Array.isArray(state.items) ? state.items : [],
    tx: Array.isArray(state.tx) ? state.tx : [],
    mail: Array.isArray(state.mail) ? state.mail : []
  };
  fs.writeFileSync(DB_FILE, JSON.stringify(clean, null, 2), 'utf8');
  return clean;
}

module.exports = {
  readState,
  writeState,
  DB_FILE
};
