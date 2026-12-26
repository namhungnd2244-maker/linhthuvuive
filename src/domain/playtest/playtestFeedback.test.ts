import { describe, expect, it } from 'vitest';
import { createPlaytestFeedbackReport, serializePlaytestFeedback } from './playtestFeedback';

describe('voluntary playtest feedback', () => {
  it('creates an anonymous report without identity or tracking fields', () => {
    const report = createPlaytestFeedbackReport({
      enjoyment: 4, favoriteMoment: 'Cáo Mây trốn sau đám mây.',
      discomfort: '', nextWish: 'Thêm tiếng suối.',
    }, '2026-12-26T12:00:00.000Z');
    expect(report).toEqual({
      product: 'Linh Thú Viên', reportVersion: 1, createdAt: '2026-12-26T12:00:00.000Z',
      enjoyment: 4, favoriteMoment: 'Cáo Mây trốn sau đám mây.', discomfort: '', nextWish: 'Thêm tiếng suối.',
    });
    expect(Object.keys(report)).not.toContain('email');
    expect(Object.keys(report)).not.toContain('playerId');
  });

  it('does not force a rating and rejects out-of-range values', () => {
    expect(createPlaytestFeedbackReport({
      enjoyment: null, favoriteMoment: '', discomfort: '', nextWish: '',
    }).enjoyment).toBeNull();
    expect(createPlaytestFeedbackReport({
      enjoyment: 9, favoriteMoment: '', discomfort: '', nextWish: '',
    }).enjoyment).toBeNull();
  });

  it('trims and bounds free-text fields', () => {
    const report = createPlaytestFeedbackReport({
      enjoyment: 3, favoriteMoment: '  ok  ', discomfort: 'x'.repeat(1300), nextWish: '',
    });
    expect(report.favoriteMoment).toBe('ok');
    expect(report.discomfort).toHaveLength(1200);
  });

  it('exports readable JSON', () => {
    const report = createPlaytestFeedbackReport({
      enjoyment: 5, favoriteMoment: 'vui', discomfort: '', nextWish: '',
    });
    expect(JSON.parse(serializePlaytestFeedback(report))).toEqual(report);
  });
});
