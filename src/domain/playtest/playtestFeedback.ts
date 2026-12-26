export interface PlaytestFeedbackInput {
  enjoyment: number | null;
  favoriteMoment: string;
  discomfort: string;
  nextWish: string;
}

export interface PlaytestFeedbackReport {
  product: 'Linh Thú Viên';
  reportVersion: 1;
  createdAt: string;
  enjoyment: number | null;
  favoriteMoment: string;
  discomfort: string;
  nextWish: string;
}

function clean(value: string, maxLength: number): string {
  return value.trim().slice(0, maxLength);
}

export function createPlaytestFeedbackReport(
  input: PlaytestFeedbackInput,
  createdAt = new Date().toISOString(),
): PlaytestFeedbackReport {
  const enjoyment = Number.isInteger(input.enjoyment) && input.enjoyment !== null
    && input.enjoyment >= 1 && input.enjoyment <= 5
    ? input.enjoyment
    : null;
  return {
    product: 'Linh Thú Viên',
    reportVersion: 1,
    createdAt,
    enjoyment,
    favoriteMoment: clean(input.favoriteMoment, 1200),
    discomfort: clean(input.discomfort, 1200),
    nextWish: clean(input.nextWish, 1200),
  };
}

export function serializePlaytestFeedback(report: PlaytestFeedbackReport): string {
  return JSON.stringify(report, null, 2);
}
