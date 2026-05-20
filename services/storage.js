import * as SecureStore from 'expo-secure-store';

const KEYS = {
  USER: 'student_user',
  USERNAME: 'student_username',
  THEME: 'student_theme',
  FAV_SUBJECT: 'student_fav_subject',
};

const save = async (key, value) => {
  try {
    await SecureStore.setItemAsync(key, JSON.stringify(value));
  } catch (e) {
    console.error('Save error:', e);
  }
};

const load = async (key) => {
  try {
    const val = await SecureStore.getItemAsync(key);
    return val ? JSON.parse(val) : null;
  } catch (e) {
    console.error('Load error:', e);
    return null;
  }
};

const remove = async (key) => {
  try {
    await SecureStore.deleteItemAsync(key);
  } catch (e) {
    console.error('Remove error:', e);
  }
};

export const saveUser = (user) => save(KEYS.USER, user);
export const getUser = () => load(KEYS.USER);
export const clearUser = () => remove(KEYS.USER);

export const saveUsername = (name) => save(KEYS.USERNAME, name);
export const getUsername = () => load(KEYS.USERNAME);

export const saveThemePref = (theme) => save(KEYS.THEME, theme);
export const getThemePref = () => load(KEYS.THEME);

export const saveFavSubject = (subject) => save(KEYS.FAV_SUBJECT, subject);
export const getFavSubject = () => load(KEYS.FAV_SUBJECT);

export const clearAllPrefs = async () => {
  await remove(KEYS.USERNAME);
  await remove(KEYS.THEME);
  await remove(KEYS.FAV_SUBJECT);
};
