import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const algorithmPages = {
  caesar: 'caesar.html',
  vigenere: 'vigenere.html',
  aesGcm: 'aesGcm.html',
  affine: 'affine.html',
  monoalphabeticSubstitution: 'monoalphabeticSubstitution.html',
  hill: 'hill.html',
  railFenceCipher: 'railFenceCipher.html',
  atbash: 'atbash.html',
  columnarTransposition: 'columnarTransposition.html',
  hashFunctions: 'hashFunctions.html',
  xor: 'xor.html',
  des: 'des.html',
  rsa: 'rsa.html',
  elGamalCipher: 'elGamalCipher.html',
  ellipticCurve: 'ellipticCurve.html',
};

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        index: resolve(process.cwd(), 'index.html'),
        algorithmLibrary: resolve(process.cwd(), 'algorithmLibrary.html'),
        ctfRoom: resolve(process.cwd(), 'ctfRoom.html'),
        ...Object.fromEntries(
          Object.entries(algorithmPages).map(([name, file]) => [
            `algorithmInterface/${name}`,
            resolve(process.cwd(), 'algorithmInterface', file),
          ]),
        ),
      },
    },
  },
});