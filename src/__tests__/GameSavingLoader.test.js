import GameSavingLoader from '../GameSavingLoader';
import GameSaving from '../GameSaving';

describe('GameSavingLoader', () => {
  test('load возвращает объект GameSaving с корректными данными', async () => {
    const saving = await GameSavingLoader.load();

    expect(saving).toBeInstanceOf(GameSaving);
    expect(saving).toEqual({
      id: 9,
      created: 1546300800,
      userInfo: {
        id: 1,
        name: 'Hitman',
        level: 10,
        points: 2000,
      },
    });
  });

  test('конструктор GameSaving принимает строку JSON', () => {
    const saving = new GameSaving(
      '{"id":1,"created":2,"userInfo":{"id":3,"name":"X","level":4,"points":5}}',
    );
    expect(saving.id).toBe(1);
    expect(saving.created).toBe(2);
    expect(saving.userInfo).toEqual({
      id: 3, name: 'X', level: 4, points: 5,
    });
  });

  test('конструктор GameSaving принимает объект', () => {
    const saving = new GameSaving({
      id: 1,
      created: 2,
      userInfo: {
        id: 3, name: 'X', level: 4, points: 5,
      },
    });
    expect(saving.id).toBe(1);
    expect(saving.userInfo.name).toBe('X');
  });
});
