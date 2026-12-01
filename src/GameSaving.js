export default class GameSaving {
  constructor(data) {
    const parsed = typeof data === 'string' ? JSON.parse(data) : data;
    this.id = parsed.id;
    this.created = parsed.created;
    this.userInfo = {
      id: parsed.userInfo.id,
      name: parsed.userInfo.name,
      level: parsed.userInfo.level,
      points: parsed.userInfo.points,
    };
  }
}
