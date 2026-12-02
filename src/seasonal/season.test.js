import { getSeason, seasonFromOverride } from './season';

const d = (y, m, day, h = 12) => new Date(y, m - 1, day, h);

describe('getSeason', () => {
    it('is off before December', () => {
        expect(getSeason(d(2026, 11, 30))).toBeNull();
    });
    it('is christmas from Dec 1 to Dec 30', () => {
        expect(getSeason(d(2026, 12, 1))).toEqual({ phase: 'christmas', targetYear: 2027 });
        expect(getSeason(d(2026, 12, 30, 23))).toEqual({ phase: 'christmas', targetYear: 2027 });
    });
    it('is newyear on Dec 31, counting to next year', () => {
        expect(getSeason(d(2026, 12, 31))).toEqual({ phase: 'newyear', targetYear: 2027 });
    });
    it('is newyear from Jan 1 to Jan 6 for the current year', () => {
        expect(getSeason(d(2027, 1, 1, 0))).toEqual({ phase: 'newyear', targetYear: 2027 });
        expect(getSeason(d(2027, 1, 6, 23))).toEqual({ phase: 'newyear', targetYear: 2027 });
    });
    it('is off from Jan 7', () => {
        expect(getSeason(d(2027, 1, 7, 0))).toBeNull();
        expect(getSeason(d(2027, 7, 15))).toBeNull();
    });
});

describe('seasonFromOverride', () => {
    it('ignores missing or unknown values', () => {
        expect(seasonFromOverride(null, d(2026, 7, 1))).toBeUndefined();
        expect(seasonFromOverride('summer', d(2026, 7, 1))).toBeUndefined();
    });
    it('forces off or a phase', () => {
        expect(seasonFromOverride('off', d(2026, 12, 5))).toBeNull();
        expect(seasonFromOverride('newyear', d(2026, 7, 1))).toEqual({ phase: 'newyear', targetYear: 2027 });
    });
});
