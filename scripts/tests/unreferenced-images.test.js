const images = require('../validation/validate-images');

describe('unreferenced image scan', () => {
  afterEach(() => jest.restoreAllMocks());

  test('both CLI entry points share one implementation', () => {
    expect(require('../images/find-unreferenced')).toBe(images);
  });

  test('a failed build stops the scan before anything can be listed for deletion', () => {
    jest.spyOn(console, 'log').mockImplementation(() => {});
    const failed = { stdout: '', stderr: 'build broke', returnCode: 1 };

    expect(() => images.main(failed)).toThrow('build broke');
    expect(console.log).not.toHaveBeenCalledWith('\n=== SAVING RESULTS ===');
  });
});
