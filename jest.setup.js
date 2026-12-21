/* global jest */
jest.mock('react-native-mmkv', () => {
  const values = new Map();
  return {
    createMMKV: () => ({
      getString: key => values.get(key),
      remove: key => values.delete(key),
      set: (key, value) => values.set(key, value),
    }),
  };
});
jest.mock('react-native-keychain', () => ({
  getGenericPassword: jest.fn().mockResolvedValue(false),
  resetGenericPassword: jest.fn().mockResolvedValue(true),
  setGenericPassword: jest.fn().mockResolvedValue(true),
}));
