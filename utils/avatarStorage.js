// client/src/utils/avatarStorage.js
export const saveAvatarToStorage = (avatarData) => {
  try {
    localStorage.setItem('userAvatar', avatarData);
    return true;
  } catch (error) {
    console.error('Error saving avatar to local storage:', error);
    return false;
  }
};

export const getAvatarFromStorage = () => {
  try {
    return localStorage.getItem('userAvatar');
  } catch (error) {
    console.error('Error retrieving avatar from local storage:', error);
    return null;
  }
};

export const removeAvatarFromStorage = () => {
  try {
    localStorage.removeItem('userAvatar');
    return true;
  } catch (error) {
    console.error('Error removing avatar from local storage:', error);
    return false;
  }
};