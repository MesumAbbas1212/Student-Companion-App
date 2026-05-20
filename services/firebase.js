const FIREBASE_URL = 'https://labterminal-ab39a-default-rtdb.firebaseio.com/';

export const registerUser = async (name, email, password) => {
  try {
    const getRes = await fetch(`${FIREBASE_URL}users.json`);
    const existing = await getRes.json();
    if (existing) {
      const users = Object.values(existing);
      const found = users.find((u) => u.email === email);
      if (found) {
        return { success: false, error: 'Email already registered' };
      }
    }
    const res = await fetch(`${FIREBASE_URL}users.json`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, createdAt: new Date().toISOString() }),
    });
    const data = await res.json();
    return { success: true, user: { id: data.name, name, email } };
  } catch (err) {
    return { success: false, error: err.message };
  }
};

export const loginUser = async (email, password) => {
  try {
    const res = await fetch(`${FIREBASE_URL}users.json`);
    const data = await res.json();
    if (!data) {
      return { success: false, error: 'No users found. Please sign up first.' };
    }
    const entries = Object.entries(data);
    const found = entries.find(
      ([_, u]) => u.email === email && u.password === password
    );
    if (!found) {
      return { success: false, error: 'Invalid email or password' };
    }
    const [id, user] = found;
    return { success: true, user: { id, name: user.name, email: user.email } };
  } catch (err) {
    return { success: false, error: err.message };
  }
};

export const addNote = async (userId, note) => {
  try {
    const res = await fetch(`${FIREBASE_URL}notes/${userId}.json`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(note),
    });
    const data = await res.json();
    return { success: true, id: data.name };
  } catch (err) {
    return { success: false, error: err.message };
  }
};

export const getNotes = async (userId) => {
  try {
    const res = await fetch(`${FIREBASE_URL}notes/${userId}.json`);
    const data = await res.json();
    if (!data) return [];
    const notes = Object.entries(data).map(([id, note]) => ({
      id,
      ...note,
    }));
    return notes.reverse();
  } catch (err) {
    return [];
  }
};

export const deleteNote = async (userId, noteId) => {
  try {
    await fetch(`${FIREBASE_URL}notes/${userId}/${noteId}.json`, {
      method: 'DELETE',
    });
    return { success: true };
  } catch (err) {
    return { success: false, error: err.message };
  }
};
