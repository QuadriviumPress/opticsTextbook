const { describe, test } = require('node:test');
const assert = require('node:assert/strict');
/**
 * Integration tests for the build pipeline
 *
 * Tests that the build scripts work correctly together:
 * - copy-export-files.js
 */

const fs = require('fs');
const path = require('path');

// Test constants
const ROOT_DIR = path.join(__dirname, '../..');
const SCRIPTS_DIR = path.join(ROOT_DIR, 'scripts', 'build');

describe('Build Pipeline', () => {
  describe('Required Configuration Files', () => {
    test('should have myst.yml configuration', () => {
      const mystPath = path.join(ROOT_DIR, 'myst.yml');
      assert.equal(fs.existsSync(mystPath), true);
    });

    test('should have package.json with required scripts', () => {
      const packagePath = path.join(ROOT_DIR, 'package.json');
      assert.equal(fs.existsSync(packagePath), true);

      const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
      assert.notEqual(packageJson.scripts, undefined);

      // Required build scripts
      assert.notEqual(packageJson.scripts.build, undefined);
      assert.notEqual(packageJson.scripts['copy-exports'], undefined);
      assert.ok(packageJson.scripts.build.includes('myst-tools site'));
      assert.match(packageJson.scripts.verify, /node scripts\/validation\/validate-content\.js/);
      assert.equal(packageJson.scripts.check, 'npm run verify && myst-tools pwa && myst-tools check-site');
      assert.ok(packageJson.scripts.build.includes('--copy-exports'));
    });
  });

  describe('Export Directory Structure', () => {
    test('should have exports directory or exports configured', () => {
      const exportsDir = path.join(ROOT_DIR, 'exports');
      const mystPath = path.join(ROOT_DIR, 'myst.yml');

      // Either exports directory exists or myst.yml has export config
      const exportsExist = fs.existsSync(exportsDir);
      const mystContent = fs.readFileSync(mystPath, 'utf8');
      const hasExportConfig = mystContent.includes('exports:') || mystContent.includes('output:');

      assert.equal(exportsExist || hasExportConfig, true);
    });
  });

  describe('Build Script Dependencies', () => {
    test('scripts should use consistent path resolution', () => {
      const scriptFiles = fs.readdirSync(SCRIPTS_DIR)
        .filter(f => f.endsWith('.js'));

      scriptFiles.forEach(file => {
        const content = fs.readFileSync(path.join(SCRIPTS_DIR, file), 'utf8');

        // All scripts should define ROOT_DIR consistently
        if (content.includes('ROOT_DIR')) {
          assert.match(content, /ROOT_DIR\s*=\s*path\.join\(__dirname/);
        }
      });
    });

    test('scripts should require only installed dependencies', () => {
      const packagePath = path.join(ROOT_DIR, 'package.json');
      const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
      const allDeps = {
        ...packageJson.dependencies,
        ...packageJson.devDependencies
      };

      // Built-in modules that don't need to be in package.json
      const { isBuiltin } = require('node:module');

      const scriptFiles = fs.readdirSync(SCRIPTS_DIR)
        .filter(f => f.endsWith('.js'));

      scriptFiles.forEach(file => {
        const content = fs.readFileSync(path.join(SCRIPTS_DIR, file), 'utf8');
        const requireMatches = content.match(/require\(['"]([^'"./][^'"]*)['"]\)/g) || [];

        requireMatches.forEach(match => {
          const moduleName = match.match(/require\(['"]([^'"./][^'"]*)['"]\)/)[1];
          const baseModule = moduleName.split('/').slice(0, moduleName.startsWith('@') ? 2 : 1).join('/');

          if (!isBuiltin(moduleName)) {
            assert.ok(Object.hasOwn(allDeps, baseModule));
          }
        });
      });
    });
  });
});
