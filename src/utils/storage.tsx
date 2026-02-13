function save(key: string, value: string) {
  return localStorage.setItem(key, value);
}
function get(key: string) {
  return localStorage.getItem(key);
}

function remove(key: string) {
  return localStorage.removeItem(key);
}

function saveObject(key: string, obj: any) {
  if (obj) {
    const textObj = JSON.stringify(obj);
    save(key, textObj);
  }
}

function getObject(key: string) {
  const data = get(key);
  if (data) {
    const obj = JSON.parse(data);
    return obj;
  }
  return;
}

export const storage = {
  save,
  get,
  remove,
  saveObject,
  getObject,
};
