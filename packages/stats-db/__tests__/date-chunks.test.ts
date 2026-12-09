import { getDateChunks, getMissingDateChunks } from '../src/tasks/npm/date-chunks';

const day = (s: string) => new Date(`${s}T00:00:00Z`);
const fmt = (ranges: { start: Date; end: Date }[]) =>
  ranges.map((r) => `${r.start.toISOString().slice(0, 10)}..${r.end.toISOString().slice(0, 10)}`);

function daysBetween(start: string, end: string): string[] {
  const out: string[] = [];
  for (let d = day(start); d <= day(end); d.setUTCDate(d.getUTCDate() + 1)) {
    out.push(d.toISOString().slice(0, 10));
  }
  return out;
}

describe('fetch-downloads date chunks', () => {
  beforeAll(() => {
    jest.useFakeTimers().setSystemTime(new Date('2026-09-29T05:00:00Z'));
  });
  afterAll(() => {
    jest.useRealTimers();
  });

  it('gives a one-day range its own chunk', () => {
    expect(fmt(getDateChunks(day('2026-01-10'), day('2026-01-10')))).toEqual([
      '2026-01-10..2026-01-10',
    ]);
  });

  it('never asks npm for today, and always re-fetches the last 30 days', () => {
    // Everything stored through yesterday: only the refresh window is fetched.
    const existing = new Set(daysBetween('2026-01-01', '2026-09-28'));
    expect(fmt(getMissingDateChunks(day('2026-01-01'), new Date(), existing))).toEqual([
      '2026-08-30..2026-09-28',
    ]);
  });

  it('does not request a day npm has not published, until npm publishes it', () => {
    const existing = new Set(daysBetween('2026-01-01', '2026-09-28'));
    existing.delete('2026-03-15'); // real gap
    existing.delete('2026-07-12'); // npm outage day, no row
    const unpublished = new Set(['2026-07-12']);
    expect(
      fmt(getMissingDateChunks(day('2026-01-01'), new Date(), existing, 30, unpublished))
    ).toEqual(['2026-03-15..2026-03-15', '2026-08-30..2026-09-28']);
    // npm publishes it: requested like any other missing day
    expect(fmt(getMissingDateChunks(day('2026-01-01'), new Date(), existing, 30))).toEqual([
      '2026-03-15..2026-03-15',
      '2026-07-12..2026-07-12',
      '2026-08-30..2026-09-28',
    ]);
  });

  it('still refreshes unpublished days inside the trailing window', () => {
    const existing = new Set(daysBetween('2026-01-01', '2026-09-28'));
    existing.delete('2026-09-10');
    expect(
      fmt(getMissingDateChunks(day('2026-01-01'), new Date(), existing, 30, new Set(['2026-09-10'])))
    ).toEqual(['2026-08-30..2026-09-28']);
  });

  it('fills an older one-day gap', () => {
    const existing = new Set(daysBetween('2026-01-01', '2026-09-28'));
    existing.delete('2026-03-15');
    expect(fmt(getMissingDateChunks(day('2026-01-01'), new Date(), existing))).toEqual([
      '2026-03-15..2026-03-15',
      '2026-08-30..2026-09-28',
    ]);
  });

  it('asks again for a stored zero, with the days after it, in one request', () => {
    const existing = new Set(daysBetween('2026-01-01', '2026-09-28'));
    // Three stored zeros in May, two of them inside the first one's 30 days.
    const recheck = new Set(['2026-05-08', '2026-05-13', '2026-06-03', '2026-06-20']);
    expect(
      fmt(getMissingDateChunks(day('2026-01-01'), new Date(), existing, 30, new Set(), recheck))
    ).toEqual(['2026-05-08..2026-06-06', '2026-06-20..2026-07-19', '2026-08-30..2026-09-28']);
  });

  it('a recheck window never runs past yesterday', () => {
    const existing = new Set(daysBetween('2026-01-01', '2026-09-28'));
    expect(
      fmt(
        getMissingDateChunks(day('2026-01-01'), new Date(), existing, 30, new Set(), new Set(['2026-08-20']))
      )
    ).toEqual(['2026-08-20..2026-09-18', '2026-09-19..2026-09-28']);
  });
});
